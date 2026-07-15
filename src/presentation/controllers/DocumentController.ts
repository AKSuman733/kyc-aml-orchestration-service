import { Request, Response, NextFunction } from "express";

export class DocumentController {
  async upload(req: Request, res: Response, next: NextFunction) {
    try {
      res.status(201).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: { message: "TODO upload" },
      });
    } catch (e) {
      next(e);
    }
  }

  async download(req: Request, res: Response, next: NextFunction) {
    try {
      res.status(200).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: { message: `TODO download ${req.params.id}` },
      });
    } catch (e) {
      next(e);
    }
  }

  async metadata(req: Request, res: Response, next: NextFunction) {
    try {
      res.status(200).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: { message: `TODO metadata ${req.params.id}` },
      });
    } catch (e) {
      next(e);
    }
  }

  async deactivate(req: Request, res: Response, next: NextFunction) {
    try {
      res.status(200).json({
        success: true,
        correlationId: (req as any).correlationId,
        data: { message: `TODO deactivate ${req.params.id}` },
      });
    } catch (e) {
      next(e);
    }
  }
}

