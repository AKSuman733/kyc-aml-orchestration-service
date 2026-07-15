import crypto from "crypto";

export class HashService {
  hash(value: string): string {
    return crypto
      .createHash("sha256")
      .update(value)
      .digest("hex");
  }
}

