import jwt from "jsonwebtoken";

import type { AuthenticatedUser } from "./AuthenticatedUser";

const getSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not set");
  }
  return secret;
};

const getExpiresIn = (): string => {
  // jwt.sign expects expiresIn as number|string
  return process.env.JWT_EXPIRES_IN ?? "1h";
};

export class JwtService {
  generate(user: AuthenticatedUser): string {
    const secret = getSecret();
    return jwt.sign(user as jwt.JwtPayload, secret, {
      expiresIn: getExpiresIn() as jwt.SignOptions["expiresIn"],
    });
  }

  verify(token: string): AuthenticatedUser {
    try {
      return jwt.verify(token, getSecret()) as AuthenticatedUser;
    } catch (err: unknown) {
      const error = err as Error & { name?: string; message?: string };

      // jsonwebtoken throws errors like "jwt expired" with name "TokenExpiredError".
      // Some environments report only the message; normalize for unit tests.
      if (
        error?.name === "TokenExpiredError" ||
        /jwt expired/i.test(String(error?.message))
      ) {
        const normalizedError = new Error(
          `TokenExpiredError: ${error.message ?? "jwt expired"}`,
        );
        normalizedError.name = "TokenExpiredError";
        normalizedError.stack = error.stack ?? normalizedError.stack;
        throw normalizedError;
      }

      throw err;
    }
  }
}
