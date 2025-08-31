import { Sandbox } from "@e2b/code-interpreter";
import prisma from "../lib/prisma.js";
import { fileService } from "./fileService.js";
class SandboxService {
    async initializeSandbox(projectId) {
        try {
            console.log(`[SandboxService] Initializing sandbox for project: ${projectId}`);
            // Check if project exists
            const project = await prisma.project.findUnique({
                where: { id: projectId },
                include: { ProjectSandbox: true, ProjectS3Service: true },
            });
            console.log(`[SandboxService] Project fetch: found=${!!project}`);
            if (!project) {
                throw new Error("Project not found");
            }
            // Check if sandbox already exists and is valid
            if (project.ProjectSandbox &&
                project.ProjectSandbox.sandboxStatus === "READY") {
                const isExpired = this.isSandboxExpired(project.ProjectSandbox.sandboxExpiresAt);
                console.log(`[SandboxService] Existing sandbox: id=${project.ProjectSandbox.sandboxId}, expired=${isExpired}`);
                if (!isExpired) {
                    console.log(`[SandboxService] Sandbox already ready for project: ${projectId}`);
                    return {
                        success: true,
                        sandboxId: project.ProjectSandbox.sandboxId,
                        sandboxUrl: await this.getSandboxUrl(projectId, project.ProjectSandbox.sandboxId),
                        status: "READY",
                        message: "Sandbox already ready",
                        data: {
                            isInitialSync: false,
                            restoredFromVersion: 0,
                        },
                    };
                }
            }
            // Create new sandbox
            const newSandbox = await this.createNewSandbox();
            console.log(`[SandboxService] Created new sandbox: ${newSandbox.sandboxId}`);
            // Determine if this is initial sync or restore
            const isInitialSync = !project.ProjectS3Service?.hasInitialSync;
            let restoredFromVersion;
            console.log("[SandboxService] isInitialSync:", isInitialSync);
            console.log("[SandboxService] ProjectS3Service.latestVersion:", project.ProjectS3Service?.latestVersion);
            if (isInitialSync) {
                // Initial sync: read sandbox files and create S3 replica
                console.log(`[SandboxService] Performing initial sync for project: ${projectId}`);
                const syncResult = await fileService.saveFilesToS3(newSandbox.sandboxId, projectId);
                console.log(`[SandboxService] Initial sync complete → version=${syncResult.versionNumber}`);
                restoredFromVersion = undefined;
                // Create ProjectS3Service record
                const existingS3Service = await prisma.projectS3Service.findUnique({
                    where: { projectId },
                });
                console.log(`[SandboxService] ProjectS3Service exists=${!!existingS3Service}`);
                if (existingS3Service) {
                    await prisma.projectS3Service.update({
                        where: { projectId },
                        data: {
                            hasInitialSync: true,
                            latestVersion: syncResult.versionNumber,
                        },
                    });
                    console.log(`[SandboxService] Updated ProjectS3Service.latestVersion=${syncResult.versionNumber}`);
                }
                else {
                    await prisma.projectS3Service.create({
                        data: {
                            Project: {
                                connect: {
                                    id: projectId,
                                },
                            },
                            s3BucketPath: `projects/${projectId}`,
                            hasInitialSync: true,
                            latestVersion: syncResult.versionNumber,
                            updatedAt: new Date(),
                        },
                    });
                    console.log(`[SandboxService] Created ProjectS3Service.latestVersion=${syncResult.versionNumber}`);
                }
            }
            else {
                // Restore: download files from S3 to sandbox
                console.log(`[SandboxService] Restoring files from S3 for project: ${projectId}`);
                const restoreResult = await fileService.restoreFilesFromS3(newSandbox.sandboxId, projectId, "latest");
                restoredFromVersion = restoreResult.versionNumber;
                console.log(`[SandboxService] Restore complete → restoredFromVersion=${restoredFromVersion}`);
            }
            // Create/update ProjectSandbox record
            const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 60 minutes
            const existingSandbox = await prisma.projectSandbox.findUnique({
                where: { projectId },
            });
            console.log(`[SandboxService] Upserting ProjectSandbox (exists=${!!existingSandbox})`);
            if (existingSandbox) {
                await prisma.projectSandbox.update({
                    where: { projectId },
                    data: {
                        sandboxId: newSandbox.sandboxId,
                        sandboxStatus: "READY",
                        sandboxCreatedAt: new Date(),
                        sandboxExpiresAt: expiresAt,
                    },
                });
            }
            else {
                await prisma.projectSandbox.create({
                    data: {
                        Project: {
                            connect: {
                                id: projectId,
                            },
                        },
                        sandboxId: newSandbox.sandboxId,
                        sandboxStatus: "READY",
                        sandboxCreatedAt: new Date(),
                        sandboxExpiresAt: expiresAt,
                        updatedAt: new Date(),
                    },
                });
            }
            console.log(`[SandboxService] Sandbox initialized successfully for project: ${projectId}`);
            return {
                success: true,
                sandboxId: newSandbox.sandboxId,
                sandboxUrl: `https://${newSandbox.sandboxId}:3000`,
                status: "READY",
                message: isInitialSync
                    ? "Sandbox initialized with initial sync"
                    : "Sandbox restored from S3",
                data: {
                    isInitialSync,
                    restoredFromVersion,
                },
            };
        }
        catch (error) {
            console.error(`[SandboxService] Initialize error for project ${projectId}:`, error);
            throw error;
        }
    }
    async syncSandbox(projectId) {
        try {
            console.log(`[SandboxService] Syncing sandbox for project: ${projectId}`);
            // Check project and sandbox status
            const project = await prisma.project.findUnique({
                where: { id: projectId },
                include: { ProjectSandbox: true, ProjectS3Service: true },
            });
            console.log(`[SandboxService] Project fetch: found=${!!project}`);
            if (!project) {
                throw new Error("Project not found");
            }
            if (!project.ProjectSandbox ||
                project.ProjectSandbox.sandboxStatus !== "READY") {
                throw new Error("No active sandbox found");
            }
            // Check if sandbox is expired
            const expired = this.isSandboxExpired(project.ProjectSandbox.sandboxExpiresAt);
            console.log(`[SandboxService] Sandbox expired=${expired}`);
            if (expired) {
                throw new Error("Sandbox has expired");
            }
            // Sync current sandbox state to S3
            const syncResult = await fileService.saveFilesToS3(project.ProjectSandbox.sandboxId, projectId);
            // Update ProjectS3Service with new version
            if (project.ProjectS3Service) {
                await prisma.projectS3Service.update({
                    where: { id: project.ProjectS3Service.id },
                    data: { latestVersion: syncResult.versionNumber },
                });
                console.log(`[SandboxService] Updated ProjectS3Service.latestVersion=${syncResult.versionNumber}`);
            }
            console.log(`[SandboxService] Sandbox synced successfully for project: ${projectId}, version: ${syncResult.versionNumber}`);
            return {
                success: true,
                sandboxId: project.ProjectSandbox.sandboxId,
                sandboxUrl: `https://${project.ProjectSandbox.sandboxId}:3000`,
                status: "READY",
                message: "Sandbox synced successfully",
                data: {
                    isInitialSync: false,
                    savedVersion: syncResult.versionNumber,
                    s3Path: `projects/${projectId}`,
                },
            };
        }
        catch (error) {
            console.error(`[SandboxService] Sync error for project ${projectId}:`, error);
            throw error;
        }
    }
    async getSandboxStatus(projectId) {
        try {
            console.log(`[SandboxService] Getting status for project: ${projectId}`);
            const project = await prisma.project.findUnique({
                where: { id: projectId },
                include: { ProjectSandbox: true, ProjectS3Service: true },
            });
            console.log(`[SandboxService] Project fetch: found=${!!project}`);
            if (!project) {
                throw new Error("Project not found");
            }
            if (!project.ProjectSandbox) {
                return {
                    success: true,
                    sandboxId: "",
                    sandboxUrl: "",
                    status: "NEED_SETUP",
                    message: "No sandbox configured",
                    data: {
                        expiresAt: "",
                        isInitialSync: false,
                    },
                };
            }
            if (project.ProjectSandbox.sandboxStatus === "ERROR") {
                await prisma.projectSandbox.update({
                    where: { id: project.ProjectSandbox.id },
                    data: { sandboxStatus: "NEED_SETUP" },
                });
                console.log(`[SandboxService] Marked sandbox as NEED_SETUP in DB`);
                return {
                    success: true,
                    sandboxId: project.ProjectSandbox.sandboxId,
                    sandboxUrl: "",
                    status: "ERROR",
                    message: "Sandbox is in error state",
                    data: {
                        expiresAt: "",
                        isInitialSync: false,
                    },
                };
            }
            // check health of sandbox from e2b
            const sandbox = await this.getSandbox(projectId, project.ProjectSandbox.sandboxId);
            const isRunning = await sandbox.isRunning();
            console.log(`[SandboxService] Sandbox isRunning: ${isRunning}`);
            if (!isRunning) {
                await prisma.projectSandbox.update({
                    where: { id: project.ProjectSandbox.id },
                    data: { sandboxStatus: "ERROR" },
                });
                console.log(`[SandboxService] Marked sandbox as ERROR in DB`);
                throw new Error("Sandbox is not running");
            }
            // Check if sandbox is expired and update status if needed
            let currentStatus = project.ProjectSandbox.sandboxStatus;
            if (currentStatus === "READY" &&
                this.isSandboxExpired(project.ProjectSandbox.sandboxExpiresAt)) {
                currentStatus = "EXPIRED";
                // Update database status
                await prisma.projectSandbox.update({
                    where: { id: project.ProjectSandbox.id },
                    data: { sandboxStatus: "EXPIRED" },
                });
                console.log(`[SandboxService] Marked sandbox as EXPIRED in DB`);
            }
            const isInitialSync = project.ProjectS3Service?.hasInitialSync || false;
            const restoredFromVersion = project.ProjectS3Service?.latestVersion || 0;
            console.log(`[SandboxService] Status computed: status=${currentStatus}, isInitialSync=${isInitialSync}, restoredFromVersion=${restoredFromVersion}`);
            return {
                success: true,
                sandboxId: project.ProjectSandbox.sandboxId,
                sandboxUrl: `https://${project.ProjectSandbox.sandboxId}:3000`,
                status: currentStatus,
                message: this.getStatusMessage(currentStatus),
                data: {
                    expiresAt: project.ProjectSandbox.sandboxExpiresAt?.toISOString() || "",
                    isInitialSync,
                    restoredFromVersion: isInitialSync ? undefined : restoredFromVersion,
                },
            };
        }
        catch (error) {
            console.error(`[SandboxService] Status error for project ${projectId}:`, error);
            throw error;
        }
    }
    async restoreSandbox(projectId) {
        try {
            console.log(`[SandboxService] Restoring sandbox for project: ${projectId}`);
            // Check if project has S3 data to restore from
            const project = await prisma.project.findUnique({
                where: { id: projectId },
                include: { ProjectS3Service: true },
            });
            console.log(`[SandboxService] Project fetch: found=${!!project}`);
            if (!project) {
                throw new Error("Project not found");
            }
            if (!project.ProjectS3Service?.hasInitialSync) {
                throw new Error("No S3 data available for restoration");
            }
            // Create new sandbox
            const newSandbox = await this.createNewSandbox();
            console.log(`[SandboxService] Created new sandbox for restoration: ${newSandbox.sandboxId}`);
            // Restore files from S3 latest version
            const restoreResult = await fileService.restoreFilesFromS3(newSandbox.sandboxId, projectId, "latest");
            console.log(`[SandboxService] Restore complete → restoredFromVersion=${restoreResult.versionNumber}`);
            // Create/update ProjectSandbox record
            const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 60 minutes
            const existingSandbox = await prisma.projectSandbox.findUnique({
                where: { projectId },
            });
            console.log(`[SandboxService] Upserting ProjectSandbox (exists=${!!existingSandbox})`);
            if (existingSandbox) {
                await prisma.projectSandbox.update({
                    where: { projectId },
                    data: {
                        sandboxId: newSandbox.sandboxId,
                        sandboxStatus: "READY",
                        sandboxCreatedAt: new Date(),
                        sandboxExpiresAt: expiresAt,
                    },
                });
            }
            else {
                await prisma.projectSandbox.create({
                    data: {
                        Project: {
                            connect: {
                                id: projectId,
                            },
                        },
                        sandboxId: newSandbox.sandboxId,
                        sandboxStatus: "READY",
                        sandboxCreatedAt: new Date(),
                        sandboxExpiresAt: expiresAt,
                        updatedAt: new Date(),
                    },
                });
            }
            console.log(`[SandboxService] Sandbox restored successfully for project: ${projectId}`);
            return {
                success: true,
                sandboxId: newSandbox.sandboxId,
                sandboxUrl: `https://${newSandbox.sandboxId}:3000`,
                status: "READY",
                message: "Sandbox restored from S3",
                data: {
                    isInitialSync: false,
                    restoredFromVersion: restoreResult.versionNumber,
                    s3Path: `projects/${projectId}`,
                },
            };
        }
        catch (error) {
            console.error(`[SandboxService] Restore error for project ${projectId}:`, error);
            throw error;
        }
    }
    async getSandbox(projectId, sandboxId) {
        console.log(`[SandboxService] Getting sandbox: ${sandboxId}`);
        try {
            const sandbox = await Sandbox.connect(sandboxId);
            console.log(`[SandboxService] Sandbox connected: ${sandbox.sandboxId}`);
            return sandbox;
        }
        catch (error) {
            console.error(`[SandboxService] Failed to connect to sandbox: ${sandboxId}`, error);
            await prisma.projectSandbox.update({
                where: { projectId },
                data: { sandboxStatus: "ERROR" },
            });
            console.log(`[SandboxService] Marked sandbox as ERROR in DB`);
            return null;
        }
    }
    async createNewSandbox() {
        try {
            // Keep sandbox alive for 60 minutes (milliseconds)
            const timeoutMs = 3_600_000;
            const sandbox = await Sandbox.create("lov-clone");
            sandbox.setTimeout(timeoutMs);
            console.log(`[SandboxService] Created sandbox with 60min timeout (ms=${timeoutMs}) id=${sandbox.sandboxId}`);
            return { sandboxId: sandbox.sandboxId };
        }
        catch (error) {
            console.error("[SandboxService] Failed to create sandbox:", error);
            throw new Error("Failed to create sandbox");
        }
    }
    isSandboxExpired(expiresAt) {
        if (!expiresAt)
            return true;
        return new Date() > expiresAt;
    }
    getStatusMessage(status) {
        switch (status) {
            case "READY":
                return "Sandbox is ready";
            case "EXPIRED":
                return "Sandbox has expired";
            case "ERROR":
                return "Sandbox error occurred";
            case "NEED_SETUP":
                return "Sandbox needs setup";
            default:
                return "Unknown status";
        }
    }
    async getSandboxUrl(projectId, sandboxId, port = 3000) {
        const sandbox = await this.getSandbox(projectId, sandboxId);
        if (!sandbox) {
            throw new Error("Sandbox not found");
        }
        const host = sandbox.getHost(port);
        return `https://${host}`;
    }
}
export const sandboxService = new SandboxService();
//# sourceMappingURL=sandboxService.js.map