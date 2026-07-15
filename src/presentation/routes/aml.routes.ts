import { Router } from "express";

import { AmlController } from "../controllers/AmlController";
import { correlationId } from "../middlewares/CorrelationId";

const router = Router();
const controller = new AmlController();

router.post("/screen", correlationId, controller.screen.bind(controller));

export { router as amlRouter };

