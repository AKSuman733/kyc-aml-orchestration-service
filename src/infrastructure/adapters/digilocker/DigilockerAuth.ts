import { OAuthToken } from "./dto/OAuthToken";

export class DigilockerAuth {
  private token: OAuthToken | null = null;

  async authenticate(): Promise<OAuthToken> {
    this.token = {
      accessToken: "mock-access-token",

      refreshToken: "mock-refresh-token",

      expiresIn: 3600,

      tokenType: "Bearer",
    };

    return this.token;
  }

  async refreshToken(): Promise<OAuthToken> {
    if (!this.token) throw new Error("No token");

    this.token.accessToken = "new-access-token";

    return this.token;
  }

  async revokeToken(): Promise<boolean> {
    this.token = null;

    return true;
  }

  getCurrentToken() {
    return this.token;
  }
}
