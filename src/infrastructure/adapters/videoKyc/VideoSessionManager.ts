import { randomUUID } from "crypto";

export class VideoSessionManager {
  createSession() {
    return {
      sessionId: randomUUID(),

      meetingUrl: "https://video.vendor/demo",

      expiresAt: new Date(Date.now() + 3600000),
    };
  }
}
