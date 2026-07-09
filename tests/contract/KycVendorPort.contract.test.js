import { DigilockerAdapter } from "../../src/infrastructure/adapters/digilocker/DigilockerAdapter";
import { CkycAdapter } from "../../src/infrastructure/adapters/ckyc/CkycAdapter";
import { AmlScreeningAdapter } from "../../src/infrastructure/adapters/aml/AmlScreeningAdapter";
import { VideoKycAdapter } from "../../src/infrastructure/adapters/videoKyc/VideoKycAdapter";
const adapters = [
    new DigilockerAdapter({
        baseUrl: "",
        timeout: 1000,
        retryAttempts: 3,
    }),
    new CkycAdapter({
        baseUrl: "",
        timeout: 1000,
        retryAttempts: 3,
    }),
    new AmlScreeningAdapter({
        baseUrl: "",
        timeout: 1000,
        retryAttempts: 3,
    }),
    new VideoKycAdapter({
        baseUrl: "",
        timeout: 1000,
        retryAttempts: 3,
    }),
];
describe("KycVendorPort Contract", () => {
    test.each(adapters)("initiateVerification", async (adapter) => {
        const result = await adapter.initiateVerification({
            customerId: "1",
            documentType: "AADHAAR",
        });
        expect(result.success).toBeDefined();
        expect(result.status).toBeDefined();
        expect(result.vendorReferenceId).toBeDefined();
    });
});
