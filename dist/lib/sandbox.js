import { Sandbox } from "@e2b/code-interpreter";
// Cache for active sandboxes to avoid recreating connections
const sandboxCache = new Map();
/**
 * Get or create a sandbox instance
 * @param sandboxId - The sandbox ID
 * @returns Sandbox instance
 */
export async function getSandbox(sandboxId) {
    // Check if we already have this sandbox in cache
    if (sandboxCache.has(sandboxId)) {
        console.log(`[Sandbox] Using cached sandbox ${sandboxId}`);
        const cachedSandbox = sandboxCache.get(sandboxId);
        // Verify the sandbox is still active
        try {
            console.log(`[Sandbox] Verifying sandbox ${sandboxId} is alive`);
            await cachedSandbox.files.list("/home/user");
            return cachedSandbox;
        }
        catch (error) {
            console.log(`[Sandbox] Sandbox ${sandboxId} is no longer active, removing from cache`);
            sandboxCache.delete(sandboxId);
        }
    }
    // Create new sandbox connection
    try {
        console.log(`[Sandbox] Creating new connection to sandbox ${sandboxId}`);
        // Try to connect to existing sandbox
        const sandbox = await Sandbox.connect(sandboxId);
        console.log("setting sandbox in cache");
        // Cache the sandbox
        sandboxCache.set(sandboxId, sandbox);
        console.log(`[Sandbox] Successfully connected to sandbox ${sandboxId}`);
        return sandbox;
    }
    catch (error) {
        console.error(`[Sandbox] Failed to connect to sandbox ${sandboxId}:`, error);
        throw new Error(`Failed to connect to sandbox ${sandboxId}: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
}
/**
 * Clean up sandbox cache (useful for cleanup operations)
 * @param sandboxId - The sandbox ID to remove from cache
 */
export function cleanupSandbox(sandboxId) {
    if (sandboxCache.has(sandboxId)) {
        console.log(`[Sandbox] Cleaning up sandbox ${sandboxId} from cache`);
        sandboxCache.delete(sandboxId);
    }
}
/**
 * Clean up all sandboxes from cache
 */
export function cleanupAllSandboxes() {
    console.log(`[Sandbox] Cleaning up all sandboxes from cache (${sandboxCache.size} sandboxes)`);
    sandboxCache.clear();
}
/**
 * Get list of active sandbox IDs in cache
 * @returns Array of active sandbox IDs
 */
export function getActiveSandboxIds() {
    return Array.from(sandboxCache.keys());
}
/**
 * Check if a sandbox is active in cache
 * @param sandboxId - The sandbox ID to check
 * @returns True if sandbox is active in cache
 */
export function isSandboxActive(sandboxId) {
    return sandboxCache.has(sandboxId);
}
//# sourceMappingURL=sandbox.js.map