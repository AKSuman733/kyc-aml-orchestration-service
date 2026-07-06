export interface DocumentResponse {
  documentId: string;

  type: string;

  ownerName: string;

  issuedDate: string;

  content: string;

  digitallySigned: boolean;
}
