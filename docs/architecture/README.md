# Architecture Documentation

## Diagrams

- System Architecture
- Entity Relationship Diagram
- Verification State Machine
- Minimum KYC Sequence
- Full KYC Sequence
- EDD Sequence
- Scenario 1
- Scenario 2
- Scenario 3
- Scenario 4
- Scenario 5

## C4 Model

### Level 1 – System Context

```mermaid
flowchart TB

Customer[Customer / End User]

User[Authorized Internal User / AML Analyst]

System[KYC / AML Orchestration Service]

ExternalVendors[External KYC/AML Vendors]

Customer --> System

User --> System

System --> ExternalVendors
```

### Level 2 – Container Diagram

```mermaid
flowchart TB

Web[Client / Web App]

API[REST API / Workflow API]

Workflow[Workflow Engine]

Risk[Risk Engine]

AML[AML Workflow]

Storage[Document Storage]

DB[(PostgreSQL)]

Redis[(Redis)]

Web --> API

API --> Workflow

API --> Risk

API --> AML

Workflow --> Storage

Storage --> DB

Workflow --> Redis

Risk --> AML
```

### Level 3 – Component Diagram

```mermaid
flowchart TB

APIController[Verification Controller]

StrategyFactory[Strategy Factory]

StateMachine[Verification State Machine]

VendorAdapters[Vendor Adapters]

Encryption[Encryption Service]

Audit[Audit Trail / Hash Chain]

Timers[Timer Worker / Scheduler]

APIController --> StrategyFactory

StrategyFactory --> StateMachine

StateMachine --> VendorAdapters

StateMachine --> Encryption

StateMachine --> Audit

StateMachine --> Timers
```

### Level 4 – Code Diagram (optional)

> In this project the orchestration is implemented across domain state machine rules and side effects, plus vendor adapters behind ports. A detailed code-level diagram can be generated once the team finalizes the target modules to include.

## Deployment Diagram

```mermaid
flowchart TB

Internet[Internet]

LoadBalancer[Load Balancer]

APIPods[API Pods]

Redis[Redis]

PostgreSQL[PostgreSQL]

ObjectStorage[Object Storage]

Internet --> LoadBalancer

LoadBalancer --> APIPods

APIPods --> Redis

APIPods --> PostgreSQL

APIPods --> ObjectStorage
```

## Data Flow Diagram (Sensitive Data)

```mermaid
flowchart TB

PAN[PAN]

Aadhaar[Aadhaar]

Documents[Documents]

API[REST API]

Encrypt[Encryption]

Storage[Document Storage]

Audit[Audit / Hash Chain]

Retrieval[Document Retrieval]

Erasure[Erasure]

PAN --> API

Aadhaar --> API

Documents --> API

API --> Encrypt

Encrypt --> Storage

Storage --> Audit

API --> Retrieval

Retrieval --> Storage

API --> Erasure

Erasure --> Storage
```
