export interface DomainEvent {
  eventId: string;
  aggregateId: string;
  type: string;
  occurredAt: Date;
  payload: Record<string, unknown>;
}

