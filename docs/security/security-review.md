# Security Review

## Overview

This document provides a comprehensive security review of the KYC AML Orchestration Service. The system handles Personally Identifiable Information (PII) and sensitive financial documents, making security a top priority.

## Architecture Security

### 1. Clean Architecture with Domain Isolation
- The domain layer is completely independent of external frameworks and infrastructure
- Business logic is isolated from I/O concerns, preventing accidental data leaks
- Domain entities enforce validation rules at the boundary

### 2. Authentication & Authorization

#### JWT-Based Authentication
- Tokens are signed with a configurable secret (`JWT_SECRET`)
- Token expiration is enforced via `JWT_EXPIRES_IN` (default: 1h)
- The `JwtService` class provides `generate()` and `verify()` methods
- Token verification throws `TokenExpiredError` for expired tokens

#### Role-Based Access Control (RBAC)
- Roles: `ADMIN`, `OPERATOR`, `AUDITOR`, `COMPLIANCE_OFFICER`
- The `authorize()` middleware checks user roles before allowing access
- Unauthorized access returns 403 Forbidden

### 3. Data Encryption

#### Document Encryption (AES-256-GCM)
- All uploaded documents are encrypted using AES-256-GCM
- Each document gets a unique 256-bit Data Encryption Key (DEK)
- DEKs are wrapped (encrypted) with a Key Encryption Key (KEK) from the KMS
- Ciphertext, IV, auth tag, and wrapped DEK are stored separately in the database
- The `EncryptionService` handles encryption/decryption operations

#### Key Management
- The `KeyStore` manages encryption keys securely
- Keys are stored at the path specified by `KEY_STORE_PATH`
- The `LocalKms` provides a local KMS implementation (for development)
- Production deployments should use a cloud KMS (AWS KMS, Azure Key Vault, GCP Cloud KMS)

### 4. Audit Trail

#### Hash Chain
- Every audit event contains a `currentHash` computed from event data + `previousHash`
- This forms an immutable hash chain that prevents tampering with audit logs
- The `HashVerifier` validates the integrity of the entire chain
- Tampering with any event breaks the chain and is immediately detectable

#### Append-Only Repository
- The `AuditEventRepository` is append-only — events cannot be deleted or updated
- Database-level permissions (via Prisma migration) enforce read-only access to audit data

### 5. PII Protection

#### PII Redaction
- The `PiiRedactor` class redacts sensitive fields from logs
- Patterns: Aadhaar (12 digits), PAN (10 alphanumeric), phone numbers, emails
- Credit card numbers are also masked (for future use)

#### Data Erasure
- The `DataErasureService` implements GDPR-compliant data erasure
- Customer records are anonymized rather than hard-deleted (to maintain referential integrity)
- Anonymization replaces PII fields with hashed values

### 6. API Security

#### HTTP Headers
- `helmet` middleware sets secure HTTP headers (CSP, HSTS, X-Frame-Options, etc.)
- `cors` middleware controls cross-origin requests

#### Request Validation
- `zod` schemas validate all incoming API requests
- The `validate()` middleware checks request bodies against defined schemas
- Strict validation prevents injection attacks and malformed data

#### Correlation IDs
- Every request receives a unique correlation ID
- Correlation IDs propagate through logs for traceability
- This aids in incident investigation and audit

### 7. Vendor Adapter Security

#### Circuit Breakers
- Circuit breaker pattern prevents cascading failures to vendor APIs
- Configurable thresholds for failure counts and timeout durations
- Half-open state allows recovery testing

#### Error Classification
- Vendor errors are classified by category (authentication, rate limiting, timeout, etc.)
- Sensitive vendor error details are never exposed to API consumers

## Security Checklist

| Item | Status | Notes |
|------|--------|-------|
| AES-256-GCM Encryption | ✅ Implemented | Document encryption with wrapped DEKs |
| JWT Authentication | ✅ Implemented | Configurable expiry and secret |
| RBAC Authorization | ✅ Implemented | ADMIN, OPERATOR, AUDITOR, COMPLIANCE_OFFICER |
| PII Redaction in Logs | ✅ Implemented | Aadhaar, PAN, phone, email |
| Audit Hash Chain | ✅ Implemented | SHA-256 based, append-only |
| Data Erasure (GDPR) | ✅ Implemented | Anonymization-based erasure |
| Input Validation | ✅ Implemented | Zod schemas on all endpoints |
| Helmet Security Headers | ✅ Implemented | CSP, HSTS, X-Frame-Options |
| CORS Configuration | ✅ Implemented | Configurable origins |
| No Hardcoded Secrets | ✅ Verified | All secrets via environment variables |
| Rate Limiting | ⚠️ Not Yet | Recommended for production |
| Cloud KMS Integration | ⚠️ Extensible | LocalKMS for dev, cloud KMS for prod |
| SQL Injection Protection | ✅ Built-in | Prisma ORM with parameterized queries |
| XSS Protection | ✅ Built-in | Helmet + input sanitization |

## Recommendations

1. **Production Deployment**: Replace `LocalKms` with a cloud KMS provider (AWS KMS, Azure Key Vault, or GCP Cloud KMS)
2. **Rate Limiting**: Add rate limiting middleware (e.g., `express-rate-limit`) for all API endpoints
3. **Secrets Rotation**: Implement automated secrets rotation for JWT signing keys and encryption keys
4. **Penetration Testing**: Conduct regular penetration testing before production launch
5. **Dependency Scanning**: Use `npm audit` and Snyk/Dependabot for continuous vulnerability scanning
6. **Cloud IAM**: Use managed cloud identities instead of static API keys for vendor adapters
7. **Audit Alerts**: Set up real-time alerts for suspicious audit events (e.g., failed verification attempts)

## Incident Response

Refer to the [Runbook](../operations/runbook.md) for security incident response procedures.

