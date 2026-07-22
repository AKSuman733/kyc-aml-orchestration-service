import { Router } from "express";

import { DataComplianceController } from "../controllers/DataComplianceController";
import { correlationId } from "../middlewares/CorrelationId";
import { authenticate } from "../api/middleware/authenticate";
import { authorize } from "../api/middleware/authorize";
import { Role } from "../api/middleware/security/Role";

import { DataErasureService } from "../../application/compliance/DataErasureService";
import { LegalHoldService } from "../../application/compliance/LegalHoldService";
import { ErasureScheduler } from "../../application/compliance/ErasureScheduler";

const router = Router();

// Default wiring uses stub repository.
// Real implementations should be provided by an infrastructure adapter.
const stubLoanRepository = { hasActiveLoan: async () => false };
const stubInvestigationRepository = { isUnderInvestigation: async () => false };
const stubComplianceRepository = { hasPmlaHold: async () => false };
const stubEngine = { evaluate: async (holds: any[]) => ({ holds, allowErasure: true }) };

const service = new DataErasureService(
  new LegalHoldService(
    stubLoanRepository as any,
    stubInvestigationRepository as any,
    stubComplianceRepository as any,
    stubEngine as any,
  ),
  {
    erase: async () => {},
    anonymiseCustomer: async () => {},
  },
  new ErasureScheduler(),
);

const controller = new DataComplianceController(service);

router.post(
  "/erase",
  authenticate,
  authorize(Role.ADMIN),
  correlationId,
  controller.erase.bind(controller),
);

export { router as complianceRouter };
