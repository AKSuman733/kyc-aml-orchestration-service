import type { Request, Response, NextFunction } from "express";

import { DataErasureService } from "../../application/compliance/DataErasureService";

export class DataComplianceController {
  constructor(private service: DataErasureService) {}

  async erase(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.service.erase(req.body);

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

