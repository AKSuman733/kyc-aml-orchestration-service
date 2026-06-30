import { randomUUID } from "crypto";
import { DocumentType } from "../enums/DocumentType";

export class Document {
  readonly id = randomUUID();

  constructor(
    public customerId: string,
    public type: DocumentType,
    public encryptedPath: string,
    public encryptedDek: string,
    public iv: string,
    public authTag: string,
    public uploadedAt: Date = new Date(),
  ) {}
}
