import { Router } from "express";

import { DocumentController } from "../controllers/DocumentController";
import { correlationId } from "../middlewares/CorrelationId";

const router = Router();
const controller = new DocumentController();

router.post("/", correlationId, controller.upload.bind(controller));
router.get(
  "/:id",
  correlationId,
  controller.download.bind(controller)
);
router.get(
  "/:id/metadata",
  correlationId,
  controller.metadata.bind(controller)
);
router.delete(
  "/:id",
  correlationId,
  controller.deactivate.bind(controller)
);

export { router as documentRouter };

