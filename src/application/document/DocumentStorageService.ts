import crypto from "crypto";

import { EncryptionService } from "../../infrastructure/security/EncryptionService";
import { AccessControlService } from "./authorization/AccessControlService";
import { Actor } from "./dto/Actor";
import { UploadDocumentRequest } from "./dto/UploadDocumentRequest";
import { DocumentMetadata } from "./dto/DocumentMetadata";
import { AuditEventRepository } from "../../domain/ports/document/AuditEventRepository";
import {
  DocumentRepository,
  DocumentRecord,
  DocumentMetadataRecord,
} from "../../domain/ports/document/DocumentRepository";

export class DocumentStorageService {

  constructor(
    private readonly encryption: EncryptionService,
    private readonly repository: DocumentRepository,
    private readonly auditRepository: AuditEventRepository,
    private readonly access: AccessControlService,
  ) {}

  async uploadDocument(request: UploadDocumentRequest): Promise<string> {

    if (!this.access.canWrite(request.actor)) {

      throw new Error("403 Forbidden");

    }

    const dek = this.encryption.generateDek();

    const encrypted = this.encryption.encrypt(request.file, dek);

    const wrappedDek = this.encryption.wrapDek(dek, 1);

    const id = crypto.randomUUID();

    const record: DocumentRecord = {

      id,

      customerId: request.customerId,

      documentType: request.documentType,

      ciphertext: encrypted.ciphertext,

      iv: encrypted.iv,

      authTag: encrypted.authTag,

      wrappedDek,

      active: true,

    };

    await this.repository.save(record);

    await this.auditRepository.save({

      eventType: "DOCUMENT_UPLOAD",

      actorId: request.actor.id,

      documentId: id,

    });

    return id;

  }

  async getDocument(id: string, actor: Actor): Promise<Buffer> {

    if (!this.access.canRead(actor)) {

      throw new Error("403 Forbidden");

    }

    const document = await this.repository.find(id);

    const dek = this.encryption.unwrapDek(document.wrappedDek, 1);

    const file = this.encryption.decrypt(
      document.ciphertext,
      dek,
      document.iv,
      document.authTag,
    );

    await this.auditRepository.save({

      eventType: "DOCUMENT_READ",

      actorId: actor.id,

      documentId: id,

    });

    return file;

  }

  async getDocumentMetadata(id: string, actor: Actor): Promise<DocumentMetadata> {

    if (!this.access.canRead(actor)) {

      throw new Error("403");

    }

    const metadata: DocumentMetadataRecord = await this.repository.findMetadata(id);

    await this.auditRepository.save({

      eventType: "DOCUMENT_METADATA",

      actorId: actor.id,

      documentId: id,

    });

    return {

      id: metadata.id,

      customerId: metadata.customerId,

      documentType: metadata.documentType,

      uploadedAt: metadata.uploadedAt,

      uploadedBy: metadata.uploadedBy,

      active: metadata.active,

    };

  }

  async deactivateDocument(id: string, actor: Actor): Promise<void> {

    if (!this.access.canDeactivate(actor)) {

      throw new Error("403");

    }

    await this.repository.deactivate(id);

    await this.auditRepository.save({

      eventType: "DOCUMENT_DEACTIVATED",

      actorId: actor.id,

      documentId: id,

    });

  }

}

