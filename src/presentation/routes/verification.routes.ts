import { Router } from "express";

import { VerificationController } from "../controllers/VerificationController";
import { validate } from "../validators/validate";
import { VerificationSchema } from "../validators/VerificationValidator";
import { correlationId } from "../middlewares/CorrelationId";

const router = Router();

const controller = new VerificationController();

router.post(
  "/",
  correlationId,
  validate(VerificationSchema),
  controller.startVerification.bind(controller),
);
router.get("/:id", correlationId, controller.getVerification.bind(controller));

export { router as verificationRouter };
