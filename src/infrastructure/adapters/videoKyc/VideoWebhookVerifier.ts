import crypto from "crypto";

export class VideoWebhookVerifier {
  private readonly secret = "video-webhook-secret";

  verify(
    payload: string,

    signature: string,
  ): boolean {
    const expected = crypto

      .createHmac(
        "sha256",

        this.secret,
      )

      .update(payload)

      .digest("hex");

    return expected === signature;
  }
}
