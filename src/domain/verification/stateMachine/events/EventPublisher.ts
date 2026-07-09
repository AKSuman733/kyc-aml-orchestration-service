import { DomainEvent } from "./DomainEvent";

export class EventPublisher {
  async publish(event: DomainEvent) {
    console.log("[EVENT]", event.type);

    // Later:
    // Kafka
    // RabbitMQ
    // Redis Streams

    return;
  }
}

