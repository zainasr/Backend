import { getSandbox } from "../lib/sandbox.js";
import { downloadFile } from "../lib/s3.js";
import prisma from "../lib/prisma.js";
import crypto from "crypto";
import { IGNORED_PATHS, IGNORED_PATTERNS, TEMPLATE_FILES, } from "../lib/utils.js";
import { createFullSnapshot, updateLatestPointer, createVersionManifest, } from "../lib/s3-utils.js";
function shouldIgnorePath(path) {
    if (IGNORED_PATHS.has(path)) {
        console.log(`[FileService] Ignoring system path: ${path}`);
        return true;
    }
    for (const pattern of IGNORED_PATTERNS) {
        if (pattern.includes("*")) {
            let regex = null;
            if (pattern === "*.log") {
                regex = /\.log$/; // only files ending with .log
            }
            else if (pattern === ".env.*") {
                regex = /(^|\/)\.env(\..+)?$/; // .env or .env.*
            }
            else {
                // generic glob → safe regex with anchors
                const escaped = pattern
                    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
                    .replace(/\*/g, ".*");
                regex = new RegExp(`^.*${escaped}$`);
            }
            if (regex.test(path))
                return true;
        }
        else {
            const parts = path.split("/");
            if (parts.includes(pattern))
                return true;
        }
    }
    return false;
}
function generateChecksum(content) {
    return crypto.createHash("sha256").update(content).digest("hex").slice(0, 16);
}
function getFileSource(relativePath) {
    const source = TEMPLATE_FILES.has(relativePath) ? "template" : "agent";
    console.log(`[FileService] File ${relativePath} classified as: ${source}`);
    return source;
}
const getProjectBasePath = (projectId) => `projects/${projectId}`;
const getVersionPath = (projectId, version) => `${getProjectBasePath(projectId)}/versions/${version}`;
const getLatestPath = (projectId) => `${getProjectBasePath(projectId)}/latest`;
class FileService {
    async saveFilesToS3(sandboxId, projectId) {
        try {
            console.log(`[FileService] Starting initial sync for project: ${projectId}`);
            // Get current S3 version info
            const project = await prisma.project.findUnique({
                where: { id: projectId },
                include: { ProjectS3Service: true },
            });
            if (!project?.ProjectS3Service) {
                console.log("Project S3 service not configured so its means it is first time");
            }
            // Safely compute nextVersion for first-time runs as well
            const latest = project?.ProjectS3Service?.latestVersion ?? 0;
            const nextVersion = latest + 1;
            console.log(`[FileService] Creating version ${nextVersion}`);
            // Read files from sandbox
            const sandbox = await getSandbox(sandboxId);
            const files = await this.readSandboxFiles(sandbox, "/home/user");
            console.log(`[FileService] Found ${files.length} files`);
            // Clean file paths (remove /home/user/ prefix)
            const cleanFiles = files.map((file) => ({
                ...file,
                path: file.path.replace(/^\/home\/user\//, ""),
            }));
            console.log(`[FileService] Initial sync will upload ${cleanFiles.length} files. Example paths:`, cleanFiles.slice(0, 20).map((f) => f.path));
            // Create full snapshot in both version and latest directories
            await createFullSnapshot(projectId, nextVersion, cleanFiles);
            // Create version manifest
            await createVersionManifest(projectId, nextVersion, cleanFiles, null, true);
            // Update latest pointer
            await updateLatestPointer(projectId, nextVersion, cleanFiles.length, cleanFiles.reduce((sum, f) => sum + f.content.length, 0));
            console.log("Creating FileVersion record");
            // Create FileVersion record
            await prisma.fileVersion.create({
                data: {
                    projectId,
                    versionNumber: nextVersion,
                    s3Path: `projects/${projectId}/versions/${nextVersion}`,
                    filesManifest: JSON.stringify({
                        version: nextVersion,
                        totalFiles: cleanFiles.length,
                        files: cleanFiles.map((f) => ({
                            path: f.path,
                            size: f.content.length,
                        })),
                    }),
                },
            });
            if (project?.ProjectS3Service) {
                await prisma.projectS3Service.update({
                    where: { projectId },
                    data: {
                        latestVersion: nextVersion,
                        lastGoodVersion: nextVersion,
                        hasInitialSync: true,
                        s3BucketPath: `projects/${projectId}`,
                    },
                });
            }
            else {
                console.log("Creating ProjectS3Service");
                await prisma.projectS3Service.create({
                    data: {
                        Project: {
                            connect: {
                                id: projectId,
                            },
                        },
                        latestVersion: nextVersion,
                        lastGoodVersion: nextVersion,
                        hasInitialSync: true,
                        s3BucketPath: `projects/${projectId}`,
                        updatedAt: new Date(),
                    },
                });
            }
            console.log(`[FileService] Initial sync completed: version ${nextVersion}`);
            return { versionNumber: nextVersion };
        }
        catch (error) {
            console.error(`[FileService] Initial sync error:`, error);
            throw error;
        }
    }
    async restoreFilesFromS3(sandboxId, projectId, version) {
        try {
            console.log(`[FileService] Restoring files for project: ${projectId}, version: ${version}`);
            const sandbox = await getSandbox(sandboxId);
            const basePath = getProjectBasePath(projectId);
            // Resolve the version and manifest location based on input
            let targetVersion;
            if (typeof version === "number") {
                targetVersion = version;
            }
            else {
                // version === 'latest' → read manifests/latest.json to resolve number
                const latestPointerRaw = await downloadFile(`${basePath}/manifests/latest.json`);
                const latestPointer = JSON.parse(latestPointerRaw);
                // Prefer latestVersion; fallback to parsing pointsTo if present
                if (typeof latestPointer.latestVersion === "number") {
                    targetVersion = latestPointer.latestVersion;
                }
                else if (typeof latestPointer.pointsTo === "string") {
                    const match = /versions\/(\d+)/.exec(latestPointer.pointsTo);
                    if (!match)
                        throw new Error("Invalid latest pointer format");
                    targetVersion = Number(match[1]);
                }
                else {
                    throw new Error("latest.json missing latestVersion/pointsTo");
                }
            }
            // Load manifest for resolved version
            const manifestJson = await downloadFile(`${basePath}/manifests/${targetVersion}.json`);
            const manifest = JSON.parse(manifestJson);
            console.log(`[FileService] Restoring ${manifest.files.length} files from version ${manifest.version}`);
            // Decide restore path for file contents
            const restorePath = typeof version === "number"
                ? getVersionPath(projectId, targetVersion)
                : getLatestPath(projectId);
            // 1) Controlled cleanup: compute files to delete so sandbox matches manifest exactly
            //    - Do not delete node_modules or system dirs; only delete files not present in manifest
            const existingFiles = await this.readSandboxFiles(sandbox, "/home/user");
            const existingSet = new Set(existingFiles.map((f) => f.path.replace(/^\/home\/user\//, "")));
            const manifestSet = new Set(manifest.files.map((f) => f.path));
            const toDelete = [];
            for (const relPath of existingSet) {
                // Preserve runtime/system/caches and node_modules
                if (relPath.startsWith("node_modules/") ||
                    relPath === "node_modules" ||
                    relPath.startsWith(".e2b/") ||
                    relPath.startsWith(".npm/") ||
                    relPath.startsWith(".cache/") ||
                    relPath.startsWith(".pnpm-store/") ||
                    relPath === ".bashrc" ||
                    relPath === ".profile") {
                    continue;
                }
                if (!manifestSet.has(relPath)) {
                    toDelete.push(relPath);
                }
            }
            if (toDelete.length > 0) {
                console.log(`[FileService] Deleting ${toDelete.length} paths not present in manifest`);
                // Try to delete via shell for speed; fallback to file-by-file if unavailable
                const deleteCmd = `set -e; cd /home/user; ` +
                    toDelete.map((p) => `rm -rf -- ${JSON.stringify(p)}`).join(" && ");
                await this.tryRunShell(sandbox, deleteCmd);
            }
            else {
                console.log(`[FileService] No deletions needed; workspace already clean`);
            }
            // 2) Restore each file to sandbox (only the paths listed in manifest)
            for (const fileInfo of manifest.files) {
                const fileContent = await downloadFile(`${restorePath}/${fileInfo.path}`);
                const sandboxPath = `/home/user/${fileInfo.path}`;
                await sandbox.files.write(sandboxPath, fileContent);
                console.log(`[FileService] Restored: ${fileInfo.path}`);
            }
            // 3) Reinstall dependencies deterministically
            console.log(`[FileService] Reinstalling dependencies (npm ci/install)`);
            const installCmd = "set -e; cd /home/user; if [ -f package-lock.json ]; then npm ci --silent; else npm install --silent; fi";
            await this.tryRunShell(sandbox, installCmd);
            console.log(`[FileService] Restore completed for project: ${projectId}, version: ${manifest.version}`);
            return { versionNumber: manifest.version };
        }
        catch (error) {
            console.error(`[FileService] Restore error for project ${projectId}:`, error);
            throw error;
        }
    }
    async readSandboxFiles(sandbox, basePath) {
        const files = [];
        const entries = (await Promise.race([
            sandbox.files.list(basePath),
            new Promise((_, reject) => setTimeout(() => reject(new Error("Listing timeout")), 15000)),
        ]));
        console.log(`[FileService] Scanning directory: ${basePath} (entries: ${entries.length})`);
        for (const entry of entries) {
            const fullPath = `${basePath}/${entry.name}`.replace(/\/+/g, "/");
            if (shouldIgnorePath(fullPath)) {
                console.log(`[FileService] ⏭️ Skipping ignored entry: ${fullPath}`);
                continue;
            }
            if (entry.type === "dir") {
                const childFiles = await this.readSandboxFiles(sandbox, fullPath);
                for (const cf of childFiles) {
                    files.push(cf);
                }
            }
            else {
                try {
                    const content = (await Promise.race([
                        sandbox.files.read(fullPath),
                        new Promise((_, reject) => setTimeout(() => reject(new Error("Read timeout")), 15000)),
                    ]));
                    if (!content) {
                        console.log(`[FileService] ⏭️ Skipping empty file: ${fullPath}`);
                        continue;
                    }
                    files.push({ path: fullPath, content });
                    console.log(`[FileService] ✅ Include file: ${fullPath} (${content.length} bytes)`);
                }
                catch (error) {
                    console.error(`[FileService] ❌ Error reading file ${fullPath}:`, error);
                    if (error instanceof Error &&
                        (error.message.includes("timeout") ||
                            error.message.includes("is a directory"))) {
                        console.log(`[FileService] ⏭️ Skipping file due to timeout/directory error: ${fullPath}`);
                        continue;
                    }
                    throw error;
                }
            }
        }
        return files;
    }
    async tryRunShell(sandbox, cmd) {
        try {
            if (typeof sandbox.runCommand === "function") {
                await sandbox.runCommand(cmd);
                return;
            }
        }
        catch (e) {
            console.warn("[FileService] sandbox.runCommand failed, trying alternatives", e);
        }
        try {
            if (sandbox.terminal && typeof sandbox.terminal.run === "function") {
                await sandbox.terminal.run(cmd);
                return;
            }
        }
        catch (e) {
            console.warn("[FileService] sandbox.terminal.run failed", e);
        }
        try {
            if (typeof sandbox.exec === "function") {
                await sandbox.exec(cmd);
                return;
            }
        }
        catch (e) {
            console.warn("[FileService] sandbox.exec failed", e);
        }
        console.warn(`[FileService] No supported shell execution method found; skipped command: ${cmd}`);
    }
}
export const fileService = new FileService();
//# sourceMappingURL=fileService.js.map