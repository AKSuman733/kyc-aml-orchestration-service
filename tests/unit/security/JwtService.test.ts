import { JwtService } from "../../../src/presentation/api/middleware/security/JwtService";
import { Role } from "../../../src/presentation/api/middleware/security/Role";

describe("JwtService", () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...ORIGINAL_ENV };
    process.env.JWT_SECRET = "test-secret-very-long-value-123456";
    process.env.JWT_EXPIRES_IN = "1h";
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  test("Generate Token", () => {
    const service = new JwtService();
    const token = service.generate({
      id: "1",
      email: "a@test.com",
      role: Role.ADMIN,
    });
    expect(token).toBeDefined();
    expect(typeof token).toBe("string");
    expect(token.length).toBeGreaterThan(0);
  });

  test("Verify Token", () => {
    const service = new JwtService();

    const token = service.generate({
      id: "1",
      email: "a@test.com",
      role: Role.ADMIN,
    });

    const payload = service.verify(token);

    expect(payload.id).toBe("1");
    expect(payload.email).toBe("a@test.com");
    expect(payload.role).toBe(Role.ADMIN);
  });

  test("Invalid Token", () => {
    const service = new JwtService();

    expect(() => service.verify("abc")).toThrow();
  });

  test("Expired Token", async () => {
    process.env.JWT_EXPIRES_IN = "1s";

    const service = new JwtService();
    const token = service.generate({
      id: "1",
      email: "a@test.com",
      role: Role.ADMIN,
    });

    await new Promise((r) => setTimeout(r, 2000));

    expect(() => service.verify(token)).toThrow(/TokenExpiredError/);
  });
});

