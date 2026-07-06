export interface VideoResult {
  sessionId: string;

  livenessScore: number;

  faceMatchConfidence: number;

  recordingUrl: string;
}
