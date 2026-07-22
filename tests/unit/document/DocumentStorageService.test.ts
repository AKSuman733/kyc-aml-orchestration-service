import { EncryptionService } from "../../../src/infrastructure/security/EncryptionService";
import { LocalKms } from "../../../src/infrastructure/security/LocalKms";
import { KeyStore } from "../../../src/infrastructure/security/KeyStore";
import { DocumentStorageService } from "../../../src/application/document/DocumentStorageService";
import { AccessControlService } from "../../../src/application/document/authorization/AccessControlService";
import { Role } from "../../../src/application/document/authorization/Role";
import { Actor } from "../../../src/application/document/dto/Actor";

import {
  DocumentRepository,
  DocumentRecord,
  DocumentMetadataRecord,
} from "../../../src/domain/ports/document/DocumentRepository";
import { AuditEventRepository } from "../../../src/domain/ports/document/AuditEventRepository";

describe("DocumentStorageService", () => {
  const encryption = new EncryptionService(new LocalKms(new KeyStore()));
  const access = new AccessControlService();

  function customerActor(): Actor {
    return { id: "cust-1", role: Role.CUSTOMER } as Actor;
  }

  function adminActor(): Actor {
    return { id: "admin-1", role: Role.ADMIN } as Actor;
  }

  test("Upload: encrypt/store + audit event", async () => {
    const repository: Partial<DocumentRepository> = {
      save: jest.fn().mockResolvedValue(undefined),
    };

    const auditRepository: Partial<AuditEventRepository> = {
      save: jest.fn().mockResolvedValue(undefined),
    };

    const service = new DocumentStorageService(
      encryption,
      repository as DocumentRepository,
      auditRepository as AuditEventRepository,
      access,
    );

    const request = {
      actor: customerActor(),
      customerId: "cust-1",
      documentType: "PAN" as any,
      file: Buffer.from("file-bytes"),
    };

    const id = await service.uploadDocument(request as any);

    expect(repository.save).toHaveBeenCalledTimes(1);
    const savedRecord = (repository.save as jest.Mock).mock
      .calls[0][0] as DocumentRecord;
    expect(savedRecord.id).toBe(id);
    expect(savedRecord.ciphertext.length).toBeGreaterThan(0);

    expect(auditRepository.save).toHaveBeenCalledTimes(1);
    expect(auditRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        eventType: "DOCUMENT_UPLOAD",
      }),
    );
  });

  test("Customer cannot deactivate (403)", async () => {
    const repository: Partial<DocumentRepository> = {
      deactivate: jest.fn().mockResolvedValue(undefined),
    };

    const auditRepository: Partial<AuditEventRepository> = {
      save: jest.fn().mockResolvedValue(undefined),
    };

    const service = new DocumentStorageService(
      encryption,
      repository as DocumentRepository,
      auditRepository as AuditEventRepository,
      access,
    );

    await expect(
      service.deactivateDocument("doc-1", customerActor()),
    ).rejects.toThrow("403");

    // Ensure authorization fails before any audit write
    expect(repository.deactivate).not.toHaveBeenCalled();
    expect(auditRepository.save).not.toHaveBeenCalled();
  });

  test("Metadata: repository.findMetadata called and audit saved", async () => {
    const repository: Partial<DocumentRepository> = {
      findMetadata: jest.fn().mockResolvedValue({
        id: "doc-1",
        customerId: "cust-1",
        documentType: "PAN" as any,
        uploadedAt: new Date("2020-01-01"),
        uploadedBy: "cust-1",
        active: true,
      } satisfies DocumentMetadataRecord),
    };

    const auditRepository: Partial<AuditEventRepository> = {
      save: jest.fn().mockResolvedValue(undefined),
    };

    const service = new DocumentStorageService(
      encryption,
      repository as DocumentRepository,
      auditRepository as AuditEventRepository,
      access,
    );

    await service.getDocumentMetadata("doc-1", adminActor());

    expect(repository.findMetadata).toHaveBeenCalledTimes(1);
    expect(auditRepository.save).toHaveBeenCalledWith(
      expect.objectContaining({
        eventType: "DOCUMENT_METADATA",
      }),
    );
  });
});
