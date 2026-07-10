/*
  Warnings:

  - You are about to drop the column `aadhaarNumber` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `kycStatus` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `panNumber` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `riskScore` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `encryptedDek` on the `Document` table. All the data in the column will be lost.
  - You are about to drop the column `encryptedPath` on the `Document` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `Document` table. All the data in the column will be lost.
  - You are about to drop the `VerificationRequest` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `actorId` to the `AuditEvent` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ciphertext` to the `Document` table without a default value. This is not possible if the table is not empty.
  - Added the required column `documentType` to the `Document` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Document` table without a default value. This is not possible if the table is not empty.
  - Added the required column `wrappedDek` to the `Document` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `iv` on the `Document` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `authTag` on the `Document` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "AuditEvent" DROP CONSTRAINT "AuditEvent_customerId_fkey";

-- DropForeignKey
ALTER TABLE "VerificationRequest" DROP CONSTRAINT "VerificationRequest_customerId_fkey";

-- DropIndex
DROP INDEX "Customer_aadhaarNumber_key";

-- DropIndex
DROP INDEX "Customer_panNumber_key";

-- AlterTable
ALTER TABLE "AuditEvent" ADD COLUMN     "actorId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Customer" DROP COLUMN "aadhaarNumber",
DROP COLUMN "kycStatus",
DROP COLUMN "panNumber",
DROP COLUMN "riskScore";

-- AlterTable
ALTER TABLE "Document" DROP COLUMN "encryptedDek",
DROP COLUMN "encryptedPath",
DROP COLUMN "type",
ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "ciphertext" BYTEA NOT NULL,
ADD COLUMN     "documentType" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "wrappedDek" BYTEA NOT NULL,
DROP COLUMN "iv",
ADD COLUMN     "iv" BYTEA NOT NULL,
DROP COLUMN "authTag",
ADD COLUMN     "authTag" BYTEA NOT NULL;

-- DropTable
DROP TABLE "VerificationRequest";

-- CreateTable
CREATE TABLE "Workflow" (
    "id" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "tier" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Workflow_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Workflow_customerId_idx" ON "Workflow"("customerId");

-- CreateIndex
CREATE INDEX "Workflow_state_idx" ON "Workflow"("state");

-- CreateIndex
CREATE INDEX "AuditEvent_customerId_idx" ON "AuditEvent"("customerId");

-- CreateIndex
CREATE INDEX "AuditEvent_createdAt_idx" ON "AuditEvent"("createdAt");

-- CreateIndex
CREATE INDEX "Customer_email_idx" ON "Customer"("email");

-- CreateIndex
CREATE INDEX "Customer_phone_idx" ON "Customer"("phone");

-- CreateIndex
CREATE INDEX "Document_customerId_idx" ON "Document"("customerId");

-- CreateIndex
CREATE INDEX "Document_documentType_idx" ON "Document"("documentType");

-- CreateIndex
CREATE INDEX "WorkflowTimer_workflowId_idx" ON "WorkflowTimer"("workflowId");

-- CreateIndex
CREATE INDEX "WorkflowTimer_executeAt_idx" ON "WorkflowTimer"("executeAt");

-- AddForeignKey
ALTER TABLE "Workflow" ADD CONSTRAINT "Workflow_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
