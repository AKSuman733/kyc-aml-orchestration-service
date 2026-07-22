# Enhanced Due Diligence (EDD)

```mermaid
sequenceDiagram

Customer->>Workflow: Verification

Workflow->>Risk: Calculate

Risk-->>Workflow: High Risk

Workflow->>AML: Screen

AML-->>Workflow: Match

Workflow->>VideoKYC: Manual Verification

VideoKYC-->>Workflow: Passed

Workflow-->>Customer: Approved
```
