export interface DocumentRepository {

  save(record: DocumentRecord): Promise<void>;

  find(id: string): Promise<DocumentRecord>;

  findMetadata(id: string): Promise<DocumentMetadataRecord>;

  deactivate(id: string): Promise<void>;

}

export interface DocumentRecord {

  id: string;

  customerId: string;

  documentType: string;

  ciphertext: Buffer;

  iv: Buffer;

  authTag: Buffer;

  wrappedDek: Buffer;

  active: boolean;

}

export interface DocumentMetadataRecord {

  id: string;

  customerId: string;

  documentType: string;

  uploadedAt: Date;

  uploadedBy: string;

  active: boolean;

}

