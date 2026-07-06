import jwt from "jsonwebtoken";

export class VideoJwtService {
  private readonly secret = "video-secret";

  generateToken(customerId: string): string {
    return jwt.sign(
      {
        customerId,
      },

      this.secret,

      {
        expiresIn: "1h",
      },
    );
  }

  verifyToken(token: string) {
    return jwt.verify(
      token,

      this.secret,
    );
  }
}
