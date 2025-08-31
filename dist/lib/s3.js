import { S3Client, PutObjectCommand, GetObjectCommand, ListObjectsV2Command, CopyObjectCommand, DeleteObjectCommand, } from "@aws-sdk/client-s3";
// Add retry logic for DNS failures
const s3Client = new S3Client({
    region: process.env.AWS_REGION || "ap-south-1",
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
    maxAttempts: 3, // Retry failed requests
    retryMode: "adaptive", // Adaptive retry strategy
});
const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || "ai-builder-next-js";
/**
 * Upload a file to S3
 */
export async function uploadFile(key, content) {
    try {
        console.log(`[S3] Uploading file: ${key} (${content.length} bytes)`);
        const command = new PutObjectCommand({
            Bucket: BUCKET_NAME,
            Key: key,
            Body: content,
            ContentType: getContentType(key),
        });
        await s3Client.send(command);
        console.log(`[S3] Successfully uploaded: ${key}`);
    }
    catch (error) {
        console.error(`[S3] Failed to upload ${key}:`, error);
        throw error;
    }
}
// Add retry wrapper for upload operations
async function uploadWithRetry(key, content, maxRetries = 3) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            await uploadFile(key, content);
            return; // Success
        }
        catch (error) {
            if (attempt === maxRetries)
                throw error;
            if (error instanceof Error && error.message.includes("EAI_AGAIN")) {
                console.log(`[S3] DNS resolution failed, retrying in ${attempt * 2} seconds...`);
                await new Promise((resolve) => setTimeout(resolve, attempt * 2000));
                continue;
            }
            throw error; // Don't retry other errors
        }
    }
}
/**
 * Download a file from S3
 */
export async function downloadFile(key) {
    try {
        console.log(`[S3] Downloading file: ${key}`);
        const command = new GetObjectCommand({
            Bucket: BUCKET_NAME,
            Key: key,
        });
        const response = await s3Client.send(command);
        const content = await response.Body?.transformToString();
        if (!content) {
            throw new Error(`Empty content for file: ${key}`);
        }
        console.log(`[S3] Successfully downloaded: ${key} (${content.length} bytes)`);
        return content;
    }
    catch (error) {
        console.error(`[S3] Failed to download ${key}:`, error);
        throw error;
    }
}
/**
 * List files in S3 directory
 */
export async function listFiles(prefix) {
    try {
        console.log(`[S3] Listing files with prefix: ${prefix}`);
        const command = new ListObjectsV2Command({
            Bucket: BUCKET_NAME,
            Prefix: prefix,
        });
        const response = await s3Client.send(command);
        const files = response.Contents?.map((obj) => obj.Key).filter(Boolean) || [];
        console.log(`[S3] Found ${files.length} files with prefix: ${prefix}`);
        return files;
    }
    catch (error) {
        console.error(`[S3] Failed to list files with prefix ${prefix}:`, error);
        throw error;
    }
}
/**
 * Copy an S3 object
 */
export async function copyObject(sourceKey, destKey) {
    try {
        console.log(`[S3] Copying ${sourceKey} to ${destKey}`);
        const command = new CopyObjectCommand({
            Bucket: BUCKET_NAME,
            CopySource: `${BUCKET_NAME}/${sourceKey}`,
            Key: destKey,
        });
        await s3Client.send(command);
        console.log(`[S3] Successfully copied ${sourceKey} to ${destKey}`);
    }
    catch (error) {
        console.error(`[S3] Failed to copy ${sourceKey} to ${destKey}:`, error);
        throw error;
    }
}
/**
 * Delete a file from S3
 */
export async function deleteFile(key) {
    try {
        console.log(`[S3] Deleting file: ${key}`);
        const command = new DeleteObjectCommand({
            Bucket: BUCKET_NAME,
            Key: key,
        });
        await s3Client.send(command);
        console.log(`[S3] Successfully deleted: ${key}`);
    }
    catch (error) {
        console.error(`[S3] Failed to delete ${key}:`, error);
        throw error;
    }
}
/**
 * Helper function to determine content type
 */
function getContentType(key) {
    const ext = key.split(".").pop()?.toLowerCase();
    const contentTypes = {
        tsx: "text/plain",
        ts: "text/plain",
        js: "text/plain",
        jsx: "text/plain",
        json: "application/json",
        css: "text/css",
        html: "text/html",
        md: "text/markdown",
        txt: "text/plain",
    };
    return contentTypes[ext || ""] || "application/octet-stream";
}
//# sourceMappingURL=s3.js.map