/*
  Warnings:

  - You are about to drop the column `SandboxUrl` on the `Fragment` table. All the data in the column will be lost.
  - You are about to drop the column `lastSandboxActivity` on the `Project` table. All the data in the column will be lost.
  - Added the required column `sandboxUrl` to the `Fragment` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "SandboxStatus" AS ENUM ('PREPARING', 'READY', 'EXPIRED', 'ERROR');

-- CreateEnum
CREATE TYPE "VersionStatus" AS ENUM ('OK', 'BROKEN', 'ROLLEDBACK');

-- AlterTable
ALTER TABLE "FileVersion" ADD COLUMN     "filesManifest" JSONB,
ADD COLUMN     "status" "VersionStatus" NOT NULL DEFAULT 'OK';

-- AlterTable
ALTER TABLE "Fragment" DROP COLUMN "SandboxUrl",
ADD COLUMN     "projectId" TEXT,
ADD COLUMN     "sandboxUrl" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Message" ADD COLUMN     "isArchived" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "type" SET DEFAULT 'RESULT';

-- AlterTable
ALTER TABLE "Project" DROP COLUMN "lastSandboxActivity",
ADD COLUMN     "conversationSummary" TEXT,
ADD COLUMN     "hasInitialSync" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "lastGoodVersion" INTEGER,
ADD COLUMN     "lastMessageAt" TIMESTAMP(3),
ADD COLUMN     "messageCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "sandboxCreatedAt" TIMESTAMP(3),
ADD COLUMN     "sandboxExpiresAt" TIMESTAMP(3),
ADD COLUMN     "sandboxStatus" "SandboxStatus" NOT NULL DEFAULT 'PREPARING',
ADD COLUMN     "sandboxTemplateId" TEXT NOT NULL DEFAULT 'lov-clone',
ALTER COLUMN "currentVersion" SET DEFAULT 0;

-- CreateTable
CREATE TABLE "SandboxSession" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "sandboxId" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),
    "endedReason" TEXT,

    CONSTRAINT "SandboxSession_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SandboxSession_projectId_startedAt_idx" ON "SandboxSession"("projectId", "startedAt");

-- CreateIndex
CREATE INDEX "FileVersion_projectId_versionNumber_idx" ON "FileVersion"("projectId", "versionNumber");

-- CreateIndex
CREATE INDEX "Message_projectId_createdAt_idx" ON "Message"("projectId", "createdAt");

-- CreateIndex
CREATE INDEX "Message_projectId_isArchived_createdAt_idx" ON "Message"("projectId", "isArchived", "createdAt");

-- AddForeignKey
ALTER TABLE "Fragment" ADD CONSTRAINT "Fragment_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SandboxSession" ADD CONSTRAINT "SandboxSession_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
