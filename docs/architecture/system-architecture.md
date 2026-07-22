# System Architecture

```mermaid
flowchart TB

Client[Client / Web App]

Gateway[REST API]

Auth[JWT + RBAC]

Workflow[Workflow Engine]

Risk[Risk Engine]

AML[AML Workflow]

Storage[Document Storage]

Audit[Audit Trail]

DB[(PostgreSQL)]

Redis[(Redis)]

Digilocker[Digilocker]

CKYC[CKYC]

Video[Video KYC]

AMLVendor[AML Vendor]

Client --> Gateway

Gateway --> Auth

Auth --> Workflow

Workflow --> Risk

Workflow --> Storage

Workflow --> Audit

Workflow --> Digilocker

Workflow --> CKYC

Workflow --> Video

Risk --> AML

AML --> AMLVendor

Storage --> DB

Audit --> DB

Workflow --> Redis
```
