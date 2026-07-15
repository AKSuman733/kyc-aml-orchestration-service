import { Request, Response, NextFunction } from "express";

import { RiskService } from "../../application/risk/RiskService";
import { RiskRecalculationHandler } from "../../application/risk/RiskRecalculationHandler";
import { WorkflowRepository } from "../../infrastructure/repositories/WorkflowRepository";

export class RiskController {
  private readonly handler: RiskRecalculationHandler;

  constructor() {
    const workflowRepository = new WorkflowRepository();
    const riskService = new RiskService(undefined as any, workflowRepository);
    this.handler = new RiskRecalculationHandler(riskService);
  }


  async recalculate(req: Request, res: Response, next: NextFunction) {
    try {
      const workflowId = req.body.workflowId as string;
      const factors = req.body.factors as any;

      const result = await this.handler.handle(workflowId, factors);

      res.status(200).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: result,
      });
    } catch (e) {
      next(e);
    }
  }
}


