import { Request, Response, NextFunction } from "express";

export class AmlController {
  async screen(req: Request, res: Response, next: NextFunction) {
    try {
      res.status(200).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: { message: "TODO aml screening" },
      });
    } catch (e) {
      next(e);
    }
  }
}

