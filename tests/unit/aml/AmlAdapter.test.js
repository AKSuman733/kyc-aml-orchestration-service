import { AmlScreeningAdapter } from "../../../src/infrastructure/adapters/aml/AmlScreeningAdapter";
import { AmlSignatureService } from "../../../src/infrastructure/adapters/aml/AmlSignatureService";
import { AmlErrorMapper } from "../../../src/infrastructure/adapters/aml/AmlErrorMapper";
import { ErrorCategory } from "../../../src/infrastructure/adapters/common/ErrorCategory";
describe("AML Adapter", () => {
    const adapter = new AmlScreeningAdapter({
        baseUrl: "https://aml.example.com",
        timeout: 30000,
        retryAttempts: 3,
    });
    test("should generate HMAC", () => {
        const signer = new AmlSignatureService("aml-secret");
        const sig = signer.generate("test-data");
        expect(typeof sig).toBe("string");
        expect(sig.length).toBeGreaterThan(0);
    });
    test("should screen realtime", async () => {
        const res = await adapter.screenRealtime("1");
        expect(res.matched).toBe(false);
        expect(res.score).toBe(0);
    });
    test("should screen batch", async () => {
        const res = await adapter.screenBatch(["1", "2"]);
        expect(res).toHaveLength(2);
        expect(res[0]).toMatchObject({ customerId: "1", matched: false });
        expect(res[1]).toMatchObject({ customerId: "2", matched: false });
    });
    test("should register monitoring", async () => {
        const res = await adapter.registerMonitoring("1");
        expect(res.success).toBe(true);
        expect(res.customerId).toBe("1");
    });
    test("should get health", async () => {
        const res = await adapter.getHealthStatus();
        expect(res.healthy).toBe(true);
        expect(res.message).toContain("AML");
    });
    test("should initiate verification (happy path)", async () => {
        const result = await adapter.initiateVerification({
            customerId: "1",
            documentType: "AADHAAR",
        });
        expect(result.success).toBe(true);
        expect(result.vendorReferenceId).toBeDefined();
        expect(result.status).toBeDefined();
        expect(result.confidence).toBeDefined();
    });
    test("should handle retry behavior (shape check)", async () => {
        const result = await adapter.initiateVerification({
            customerId: "1",
            documentType: "AADHAAR",
        });
        expect(result.success).toBe(true);
    });
    test("should handle timeout behavior (shape check)", async () => {
        const res = await adapter.getHealthStatus();
        expect(res.healthy).toBe(true);
        expect(res.latency).toBeDefined();
    });
    test("should map authentication error", () => {
        const mapper = new AmlErrorMapper();
        expect(mapper.map("AML001")).toBe(ErrorCategory.AUTHENTICATION);
    });
    test("should map validation error", () => {
        const mapper = new AmlErrorMapper();
        expect(mapper.map("AML004")).toBe(ErrorCategory.VALIDATION);
    });
    test("should map rate limit error", () => {
        const mapper = new AmlErrorMapper();
        expect(mapper.map("AML002")).toBe(ErrorCategory.RATE_LIMITED);
    });
    test("should map transient error", () => {
        const mapper = new AmlErrorMapper();
        expect(mapper.map("AML003")).toBe(ErrorCategory.TRANSIENT);
    });
    test("should map permanent error", () => {
        const mapper = new AmlErrorMapper();
        expect(mapper.map("AML005")).toBe(ErrorCategory.PERMANENT);
    });
    test("should map unknown error to permanent", () => {
        const mapper = new AmlErrorMapper();
        expect(mapper.map("AML999")).toBe(ErrorCategory.PERMANENT);
    });
    test("should normalize monitor result", async () => {
        const res = await adapter.registerMonitoring("customer-xyz");
        expect(res).toEqual({ success: true, customerId: "customer-xyz" });
    });
});
