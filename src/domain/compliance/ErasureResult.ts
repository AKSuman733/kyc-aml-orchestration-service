export type ErasureStatus = "COMPLETED" | "PARTIAL" | "SCHEDULED";

export interface ErasureResult {
  status: ErasureStatus;
  message: string;
  nextReview?: Date;
}

