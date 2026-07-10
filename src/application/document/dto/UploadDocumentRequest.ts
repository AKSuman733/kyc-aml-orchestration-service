import { Actor } from "./Actor";

export interface UploadDocumentRequest {

  customerId: string;

  documentType: string;

  file: Buffer;

  actor: Actor;

}

