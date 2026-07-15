import { Request, Response, NextFunction } from "express";

export class VerificationController {
  async startVerification(req: Request, res: Response, next: NextFunction) {
    try {
      // TODO wire to use-case
      const result = {
        verificationId: "TODO",
        ...req.body,
      };

      res.status(201).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async getVerification(req: Request, res: Response, next: NextFunction) {
    try {
      // TODO wire to use-case
      const result = {
        id: req.params.id,
        status: "TODO",
      };

      res.status(200).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

