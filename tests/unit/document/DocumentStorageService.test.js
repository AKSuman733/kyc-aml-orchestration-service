import { EncryptionService } from "../../../src/infrastructure/security/EncryptionService";
import { LocalKms } from "../../../src/infrastructure/security/LocalKms";
import { KeyStore } from "../../../src/infrastructure/security/KeyStore";
import { DocumentStorageService } from "../../../src/application/document/DocumentStorageService";
import { AccessControlService } from "../../../src/application/document/authorization/AccessControlService";
import { Role } from "../../../src/application/document/authorization/Role";
describe("DocumentStorageService", () => {
    const encryption = new EncryptionService(new LocalKms(new KeyStore()));
    const access = new AccessControlService();
    function customerActor() {
        return { id: "cust-1", role: Role.CUSTOMER };
    }
    function adminActor() {
        return { id: "admin-1", role: Role.ADMIN };
    }
    test("Upload: encrypt/store + audit event", async () => {
        const repository = {
            save: jest.fn().mockResolvedValue(undefined),
        };
        const auditRepository = {
            save: jest.fn().mockResolvedValue(undefined),
        };
        const service = new DocumentStorageService(encryption, repository, auditRepository, access);
        const request = {
            actor: customerActor(),
            customerId: "cust-1",
            documentType: "PAN",
            file: Buffer.from("file-bytes"),
        };
        const id = await service.uploadDocument(request);
        expect(repository.save).toHaveBeenCalledTimes(1);
        const savedRecord = repository.save.mock.calls[0][0];
        expect(savedRecord.id).toBe(id);
        expect(savedRecord.ciphertext.length).toBeGreaterThan(0);
        expect(auditRepository.save).toHaveBeenCalledTimes(1);
        expect(auditRepository.save).toHaveBeenCalledWith(expect.objectContaining({
            eventType: "DOCUMENT_UPLOAD",
        }));
    });
    test("Customer cannot deactivate (403)", async () => {
        const repository = {
            deactivate: jest.fn().mockResolvedValue(undefined),
        };
        const auditRepository = {
            save: jest.fn().mockResolvedValue(undefined),
        };
        const service = new DocumentStorageService(encryption, repository, auditRepository, access);
        await expect(service.deactivateDocument("doc-1", customerActor())).rejects.toThrow("403");
        // Ensure authorization fails before any audit write
        expect(repository.deactivate).not.toHaveBeenCalled();
        expect(auditRepository.save).not.toHaveBeenCalled();
    });
    test("Metadata: repository.findMetadata called and audit saved", async () => {
        const repository = {
            findMetadata: jest.fn().mockResolvedValue({
                id: "doc-1",
                customerId: "cust-1",
                documentType: "PAN",
                uploadedAt: new Date("2020-01-01"),
                uploadedBy: "cust-1",
                active: true,
            }),
        };
        const auditRepository = {
            save: jest.fn().mockResolvedValue(undefined),
        };
        const service = new DocumentStorageService(encryption, repository, auditRepository, access);
        await service.getDocumentMetadata("doc-1", adminActor());
        expect(repository.findMetadata).toHaveBeenCalledTimes(1);
        expect(auditRepository.save).toHaveBeenCalledWith(expect.objectContaining({
            eventType: "DOCUMENT_METADATA",
        }));
    });
});
