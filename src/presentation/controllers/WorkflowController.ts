import { Request, Response, NextFunction } from "express";

export class WorkflowController {
  async status(req: Request, res: Response, next: NextFunction) {
    try {
      res.status(200).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: { message: `TODO workflow status ${req.params.id}` },
      });
    } catch (e) {
      next(e);
    }
  }
}

