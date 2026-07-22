# Full KYC

```mermaid
sequenceDiagram

Customer->>API: Create Verification

Customer->>API: Upload PAN

Customer->>API: Upload Aadhaar

API->>Digilocker: Verify

API->>CKYC: Search

API->>VideoKYC: Session

VideoKYC-->>Workflow: Verified

Workflow-->>Customer: Completed
```
