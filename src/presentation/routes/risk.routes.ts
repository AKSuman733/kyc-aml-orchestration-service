import { Router } from "express";

import { RiskController } from "../controllers/RiskController";
import { correlationId } from "../middlewares/CorrelationId";

const router = Router();
const controller = new RiskController();

router.post(
  "/recalculate",
  correlationId,
  controller.recalculate.bind(controller),
);

export { router as riskRouter };
