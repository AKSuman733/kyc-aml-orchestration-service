export interface AuditEventRepository {

  save(record: AuditEventRecord): Promise<void>;

}

export interface AuditEventRecord {

  eventType: string;

  actorId: string;

  documentId: string;

}

