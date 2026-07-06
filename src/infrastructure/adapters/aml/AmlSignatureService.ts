import crypto from "crypto";

export class AmlSignatureService {
  constructor(private readonly secret: string) {}

  generate(data: string): string {
    return crypto

      .createHmac(
        "sha256",

        this.secret,
      )

      .update(data)

      .digest("hex");
  }
}
