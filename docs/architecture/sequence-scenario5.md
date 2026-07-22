# Scenario 5

```mermaid
sequenceDiagram

Customer->>Compliance: Delete Request

Compliance->>LegalHold: Check

LegalHold-->>Compliance: PMLA Hold

Compliance->>Anonymisation: Partial Erase

Compliance->>Scheduler: Schedule

Scheduler->>Compliance: Retry

LegalHold-->>Compliance: Hold Removed

Compliance->>Storage: Final Erasure
```
