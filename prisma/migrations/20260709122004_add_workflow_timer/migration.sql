-- CreateTable
CREATE TABLE "WorkflowTimer" (
    "id" TEXT NOT NULL,
    "workflowId" TEXT NOT NULL,
    "timerType" TEXT NOT NULL,
    "executeAt" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WorkflowTimer_pkey" PRIMARY KEY ("id")
);
