# Scenario 2

```mermaid
sequenceDiagram

Customer->>Workflow: Full KYC

Workflow->>CKYC: Search

CKYC-->>Workflow: Match

Workflow->>VideoKYC: Verify

Workflow-->>Customer: Completed
```
