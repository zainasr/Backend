import { uploadFile } from "./s3.js";
import crypto from "crypto";
import { TEMPLATE_FILES } from "./utils.js";

// S3 path builders
export const getProjectBasePath = (projectId: string) =>
  `projects/${projectId}`;
export const getVersionPath = (projectId: string, version: number) =>
  `${getProjectBasePath(projectId)}/versions/${version}`;
export const getLatestPath = (projectId: string) =>
  `${getProjectBasePath(projectId)}/latest`;
export const getManifestPath = (projectId: string, version: string | number) =>
  `${getProjectBasePath(projectId)}/manifests/${version}.json`;

// S3 operations
export async function createFullSnapshot(
  projectId: string,
  version: number,
  files: { path: string; content: string }[]
): Promise<void> {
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

export async function updateLatestPointer(
  projectId: string,
  version: number,
  totalFiles: number,
  totalSize: number
): Promise<void> {
  const latestPointer = {
    latestVersion: version,
    pointsTo: `versions/${version}`,
    lastUpdated: new Date().toISOString(),
    totalFiles,
    totalSize,
  };

  await uploadFile(
    getManifestPath(projectId, "latest"),
    JSON.stringify(latestPointer, null, 2)
  );
}

export async function createVersionManifest(
  projectId: string,
  version: number,
  files: { path: string; content: string }[],
  baseVersion: number | null = null,
  markAllAsTemplate: boolean = false
): Promise<void> {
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

  await uploadFile(
    getManifestPath(projectId, version),
    JSON.stringify(manifest, null, 2)
  );
}

// Helper functions
function generateChecksum(content: string): string {
  return crypto.createHash("sha256").update(content).digest("hex").slice(0, 16);
}

function getFileSource(path: string): "template" | "agent" {
  return TEMPLATE_FILES.has(path) ? "template" : "agent";
}
