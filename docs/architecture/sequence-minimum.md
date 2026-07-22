# Minimum KYC

```mermaid
sequenceDiagram

Customer->>API: Create Verification

API->>Workflow: Start

Customer->>API: Upload Aadhaar

API->>Digilocker: Verify

Digilocker-->>Workflow: Success

Workflow-->>API: Completed

API-->>Customer: Verified
```
