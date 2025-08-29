/*
  Warnings:

  - Added the required column `dbProvider` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dbUrl` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "dbConfigured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "dbProvider" TEXT NOT NULL,
ADD COLUMN     "dbSchemaVersion" INTEGER,
ADD COLUMN     "dbUrl" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "userDatabaseConfigured" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "userDatabaseProvider" TEXT,
ADD COLUMN     "userDatabaseSchema" TEXT,
ADD COLUMN     "userDatabaseUrl" TEXT;
