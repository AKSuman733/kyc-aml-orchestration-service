import { OAuthToken } from "./OAuthToken";

export interface TokenResponse {
  success: boolean;

  token: OAuthToken;
}
