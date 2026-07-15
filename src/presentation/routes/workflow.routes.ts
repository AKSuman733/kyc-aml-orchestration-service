import { Router } from "express";

import { WorkflowController } from "../controllers/WorkflowController";
import { correlationId } from "../middlewares/CorrelationId";

const router = Router();
const controller = new WorkflowController();

router.get("/:id", correlationId, controller.status.bind(controller));

export { router as workflowRouter };

