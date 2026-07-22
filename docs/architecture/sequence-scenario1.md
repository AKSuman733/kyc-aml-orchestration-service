# Scenario 1

```mermaid
sequenceDiagram

Customer->>Workflow: Minimum KYC

Workflow->>Digilocker: Verify

Digilocker-->>Workflow: Success

Workflow-->>Customer: Completed
```
