# KYC AML Orchestration Service

Production-grade KYC (Know Your Customer) and AML (Anti-Money Laundering) orchestration backend built using Hexagonal Architecture (Ports & Adapters).

## 🏗 Architecture

The system follows **Hexagonal Architecture** (also known as Ports & Adapters), ensuring clean separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                     Presentation                        │
│          (Controllers, Middlewares, Validators)          │
├─────────────────────────────────────────────────────────┤
│                    Application                           │
│    (Services, Workflow Engine, Strategy Factory,         │
│     Risk Scoring, Document Storage, Timer Service)       │
├─────────────────────────────────────────────────────────┤
│                      Domain                              │
│    (Entities, Value Objects, Ports, Strategies,          │
│     State Machine, Domain Events, Risk Models)           │
├─────────────────────────────────────────────────────────┤
│                  Infrastructure                          │
│   (Adapters - Digilocker, CKYC, VideoKYC, AML,          │
│    Repositories - Prisma, Circuit Breaker,              │
│    Security - Encryption, JWT, Key Store)                │
└─────────────────────────────────────────────────────────┘
```

### Key Design Patterns
- **Clean Architecture**: Domain layer has zero external dependencies
- **Repository Pattern**: Abstract data access behind interfaces
- **Strategy Pattern**: Pluggable KYC verification strategies (MINIMUM, FULL, EDD)
- **Factory Pattern**: Vendor adapter instantiation via `VendorAdapterFactory`
- **State Machine**: Verification workflow state transitions with guards
- **Workflow Engine**: YAML-configured, multi-step workflow execution
- **Circuit Breaker**: Resilient vendor API calls with failure thresholds

## ✨ Features

### KYC Adapters
| Adapter | Status | Description |
|---------|--------|-------------|
| Digilocker | ✅ | Aadhaar/eKYC document retrieval via Digilocker API |
| CKYC | ✅ | Central KYC registry search and document download |
| Video KYC | ✅ | Video-based identity verification session management |
| AML Screening | ✅ | Sanctions, PEP, and adverse media screening |

### Core Capabilities
- **Workflow Engine**: YAML-driven KYC workflows (MINIMUM, FULL, EDD)
- **Risk Scoring**: Configurable risk factor evaluation and scoring
- **State Machine**: Formal verification state transitions with guards
- **Document Encryption**: AES-256-GCM encryption with wrapped DEKs
- **Audit Hash Chain**: Immutable, tamper-proof audit trail
- **Circuit Breakers**: Resilient vendor integration with automatic recovery
- **Reverification**: Trigger-based re-verification workflows
- **Data Erasure**: GDPR-compliant data anonymization and erasure
- **Legal Hold**: Compliance-driven data retention policies
- **Webhooks**: Vendor callback handling with signature verification

### API Features
- JWT Authentication with configurable expiry
- Role-Based Access Control (ADMIN, OPERATOR, AUDITOR, COMPLIANCE_OFFICER)
- Request validation via Zod schemas
- Correlation IDs for end-to-end tracing
- Standardized API responses
- OpenAPI 3.1 documentation
- Idempotency support

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Node.js 22** | Runtime |
| **TypeScript** | Language |
| **Express 5** | HTTP Framework |
| **PostgreSQL 16** | Database |
| **Prisma 7** | ORM & Migrations |
| **Redis 7** | Caching & Session |
| **Docker** | Containerization |
| **Jest** | Testing |
| **Zod** | Validation |
| **Winston** | Logging |
| **Helmet** | Security Headers |

## 🚀 Getting Started

### Prerequisites
- Node.js 22+
- Docker Desktop
- npm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd kyc-aml-orchestration-service

# Install dependencies
npm install

# Generate Prisma client
npm run prisma:generate

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Start infrastructure (PostgreSQL, Redis)
docker compose up -d

# Run database migrations
npm run prisma:migrate

# Start development server
npm run dev
```

### Quick Start with Docker

```bash
# Build and start all services
docker compose up --build

# The API will be available at http://localhost:3000
# Health check: http://localhost:3000/health
# Swagger UI: http://localhost:3000/api-docs
```

## 📁 Project Structure

```
kyc-platform/
├── src/
│   ├── domain/          # Enterprise business rules (entities, ports, enums, strategies)
│   │   ├── entities/    # Customer, Document, VerificationRequest, AuditEvent
│   │   ├── enums/       # KycTier, KycStatus, DocumentType, VerificationStatus
│   │   ├── errors/      # AppError, ValidationError, UnauthorizedError, etc.
│   │   ├── ports/       # Repository & service interfaces
│   │   ├── strategies/  # VerificationStrategy implementations
│   │   ├── risk/        # RiskScoringEngine, RiskFactor, RiskScore
│   │   ├── audit/       # HashChainService, HashGenerator, HashVerifier
│   │   ├── verification/ # State machine (guards, events, transitions)
│   │   ├── aml/         # AmlResult, AmlAlert, StrDraft
│   │   ├── reverification/ # ReverificationEvaluator, triggers
│   │   └── compliance/  # ErasureRequest, LegalHold, AnonymizedCustomer
│   ├── application/     # Use cases & application services
│   │   ├── services/    # StrategyFactory
│   │   ├── workflow/    # WorkflowEngine, configuration, executors
│   │   ├── risk/        # RiskService, RiskRecalculationHandler
│   │   ├── document/    # DocumentStorageService, AccessControl
│   │   ├── timers/      # TimerService, TimerWorker
│   │   ├── compliance/  # DataErasureService, LegalHoldService
│   │   ├── reverification/ # ReverificationService, RiskCascadeService
│   │   └── logging/     # Logger, PiiRedactor
│   ├── infrastructure/  # External concerns (adapters, DB, security)
│   │   ├── adapters/    # Digilocker, CKYC, VideoKYC, AML
│   │   ├── circuitBreaker/ # Circuit breaker pattern implementation
│   │   ├── config/      # Vendor configuration loading
│   │   ├── database/    # Prisma client setup
│   │   ├── factory/     # VendorAdapterFactory
│   │   ├── repositories/ # Prisma-based repository implementations
│   │   └── security/    # EncryptionService, KeyStore, JwtService
│   ├── presentation/    # HTTP layer (controllers, routes, middleware)
│   │   ├── controllers/ # Request handlers
│   │   ├── routes/      # Route definitions
│   │   ├── middleware/   # Auth, validation, error handling
│   │   ├── validators/  # Zod schemas
│   │   └── responses/   # Standardized API responses
│   └── shared/          # Shared kernel (re-exports cross-layer types)
├── config/
│   ├── workflows/       # YAML workflow definitions
│   └── vendors/         # Vendor configuration (reference)
├── prisma/              # Database schema & migrations
├── tests/
│   ├── unit/            # Unit tests
│   ├── integration/     # Integration tests
│   ├── contract/        # Contract tests (vendor adapter interface)
│   └── e2e/             # End-to-end tests
├── docs/
│   ├── api/             # OpenAPI specification
│   ├── architecture/    # System architecture, ERD, state machine, sequences
│   ├── deployment/      # Deployment guide
│   ├── operations/      # Monitoring guide & runbook
│   ├── workflow/        # Workflow configuration guide
│   └── security/        # Security review
├── docker-compose.yml   # Infrastructure services
├── Dockerfile           # Production build
└── .env.example         # Environment variables template
```

## 📚 API Documentation

### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| POST | `/api/v1/verifications` | Create verification |
| GET | `/api/v1/verifications/:id` | Get verification status |
| POST | `/api/v1/documents` | Upload document |
| GET | `/api/v1/documents/:id` | Get document |
| POST | `/api/v1/workflows` | Create workflow |
| GET | `/api/v1/workflows/:id` | Get workflow status |
| POST | `/api/v1/aml/screen` | AML screening |
| POST | `/api/v1/aml/monitor` | Start AML monitoring |
| POST | `/api/v1/risk/calculate` | Calculate risk score |
| POST | `/api/v1/risk/recalculate` | Recalculate risk score |
| POST | `/api/v1/compliance/erasure` | Request data erasure |
| POST | `/api/v1/compliance/legal-hold` | Apply legal hold |

Full OpenAPI documentation: [docs/api/openapi.yaml](docs/api/openapi.yaml)

## 🧪 Testing

```bash
# Run all tests
npm test

# Run specific test suites
npm run test:unit       # Unit tests
npm run test:integration # Integration tests
npm run test:contract   # Contract tests
npm run test:e2e        # End-to-end tests

# Run with coverage
npm run coverage
```

### Test Structure
- **Unit Tests**: Domain entities, strategies, services in isolation
- **Integration Tests**: API endpoints with mocked dependencies
- **Contract Tests**: Vendor adapter interface compliance
- **E2E Tests**: Full workflow scenarios (Minimum KYC, Full KYC, EDD)

## 🔐 Security

See the full [Security Review](docs/security/security-review.md) for detailed information.

Key security features:
- **AES-256-GCM Encryption** for document storage
- **Wrapped Data Encryption Keys (DEKs)** for key management
- **JWT Authentication** with configurable expiry
- **Role-Based Access Control** (RBAC)
- **PII Redaction** in application logs
- **Audit Hash Chain** for tamper-proof logging
- **Input Validation** via Zod schemas
- **Helmet** security headers
- **No hardcoded secrets** (all via environment variables)

## 📊 Workflows

The system supports three KYC tiers configured via YAML:

| Tier | Verification Steps | Use Case |
|------|-------------------|----------|
| **MINIMUM** | Digilocker → CKYC | Low-risk customers |
| **FULL** | Digilocker → CKYC → Video KYC | Standard customers |
| **EDD** | Digilocker → CKYC → Video KYC → AML Screening → Enhanced Review | High-risk customers |

Workflow definitions are in [`config/workflows/`](config/workflows/).

## 🚢 Deployment

See the [Deployment Guide](docs/deployment/deployment-guide.md) for production deployment instructions.

### Docker

```bash
# Build the image
docker build -t kyc-platform .

# Run with infrastructure
docker compose up --build
```

### Environment Variables

All configuration is via environment variables. See [`.env.example`](.env.example) for the complete list.

## 📈 Monitoring

See the [Monitoring Guide](docs/operations/monitoring-guide.md) for metrics, logging, and alerting setup.

- Structured JSON logging via Winston
- Request correlation IDs for tracing
- Health check endpoint at `/health`
- Graceful shutdown support

## 📋 License

ISC

## 👥 Contributing

1. Follow Clean Architecture principles
2. Domain layer must have zero external dependencies
3. All new features must include tests
4. Maintain >80% code coverage
5. Run `npm run lint` before committing

