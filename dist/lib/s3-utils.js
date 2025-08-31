import { uploadFile } from "./s3.js";
import crypto from "crypto";
import { TEMPLATE_FILES } from "./utils.js";
// S3 path builders
export const getProjectBasePath = (projectId) => `projects/${projectId}`;
export const getVersionPath = (projectId, version) => `${getProjectBasePath(projectId)}/versions/${version}`;
export const getLatestPath = (projectId) => `${getProjectBasePath(projectId)}/latest`;
export const getManifestPath = (projectId, version) => `${getProjectBasePath(projectId)}/manifests/${version}.json`;
// S3 operations
export async function createFullSnapshot(projectId, version, files) {
    const versionPath = getVersionPath(projectId, version);
    const latestPath = getLatestPath(projectId);
    // Upload files to both version and latest directories
    for (const file of files) {
        const versionKey = `${versionPath}/${file.path}`;
        const latestKey = `${latestPath}/${file.path}`;
        await uploadFile(versionKey, file.content);
        await uploadFile(latestKey, file.content);
    }
}
export async function updateLatestPointer(projectId, version, totalFiles, totalSize) {
    const latestPointer = {
        latestVersion: version,
        pointsTo: `versions/${version}`,
        lastUpdated: new Date().toISOString(),
        totalFiles,
        totalSize,
    };
    await uploadFile(getManifestPath(projectId, "latest"), JSON.stringify(latestPointer, null, 2));
}
export async function createVersionManifest(projectId, version, files, baseVersion = null, markAllAsTemplate = false) {
    const manifest = {
        version,
        timestamp: new Date().toISOString(),
        projectId,
        baseVersion,
        totalFiles: files.length,
        totalSize: files.reduce((sum, f) => sum + f.content.length, 0),
        files: files.map((file) => ({
            path: file.path,
            size: file.content.length,
            lastModified: new Date().toISOString(),
            checksum: generateChecksum(file.content),
            source: markAllAsTemplate ? "template" : getFileSource(file.path),
            type: "created",
        })),
        changes: {
            created: files.map((f) => f.path),
            modified: [],
            deleted: [],
        },
        status: "OK",
    };
    await uploadFile(getManifestPath(projectId, version), JSON.stringify(manifest, null, 2));
}
// Helper functions
function generateChecksum(content) {
    return crypto.createHash("sha256").update(content).digest("hex").slice(0, 16);
}
function getFileSource(path) {
    return TEMPLATE_FILES.has(path) ? "template" : "agent";
}
//# sourceMappingURL=s3-utils.js.map