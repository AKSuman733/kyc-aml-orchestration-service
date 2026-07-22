# Deployment Guide

This document explains how to deploy the Enterprise KYC Verification Platform in development and production environments.

Supported deployments:

- Docker Compose
- Linux VM
- Kubernetes
- Cloud VM (AWS, Azure, GCP)

---

## System Requirements

### Minimum Requirements

- CPU: 4 Cores
- Memory: 8 GB RAM
- Disk: 50 GB SSD
- Docker: 24+
- Docker Compose: v2
- Node.js: 20 LTS

### Production Recommendation

- CPU: 8+
- RAM: 16 GB+
- SSD: 200 GB+

---

## Docker Compose

### 1) Compose file version

```yaml
version: "3.9"
```

### 2) Services

```yaml
services:
  app:
    build: .

    ports:
      - "3000:3000"

    depends_on:
      - postgres

      - redis

  postgres:
    image: postgres:16

    environment:
      POSTGRES_USER: postgres

      POSTGRES_PASSWORD: password

      POSTGRES_DB: kyc

  redis:
    image: redis:7
```

### 3) Run

```bash
docker compose up --build
```

---

## Environment Variables

### Create `.env`

```env
NODE_ENV=production

PORT=3000

DATABASE_URL=

REDIS_URL=

JWT_SECRET=

KEK_SECRET=

DIGILOCKER_CLIENT_ID=

DIGILOCKER_SECRET=

AML_SECRET=

VIDEO_KYC_SECRET=
```

> Never commit `.env`.

---

## Database Migration

### Deploy schema

```bash
npx prisma migrate deploy
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Verify

```bash
npx prisma studio
```

---

## Health Endpoints

Create:

- `GET /health`
- `GET /ready`
- `GET /live`

Example:

```json
{
  "status": "UP",
  "database": "CONNECTED",
  "redis": "CONNECTED"
}
```

> Kubernetes uses these endpoints for readiness and liveness probes.

---

## Nginx Reverse Proxy

Example configuration:

```nginx
server {

    listen 443 ssl;

    server_name api.example.com;

    ssl_certificate /etc/ssl/fullchain.pem;

    ssl_certificate_key /etc/ssl/private.pem;

    location / {

        proxy_pass http://localhost:3000;

    }

}
```

---

## SSL

Use:

- Let's Encrypt
- AWS ACM
- Azure Key Vault

> Never expose HTTP in production.

---

## Logging

Recommended: **Pino**

- JSON Logs
- Loki / ELK

Log levels:

- ERROR
- WARN
- INFO
- DEBUG

> Never log:

- Aadhaar
- PAN
- JWT
- Encryption keys

---

## Scaling

Multiple API servers

```
           Load Balancer
               |
   ┌───────────┴───────────┐
   ▼                       ▼
API Server 1           API Server 2
   │                       │
   └───────────┬───────────┘
               ▼
          PostgreSQL
               ▼
             Redis
```

---

## Backups

### Database

- Daily: `pg_dump`
- Store in:
  - S3
  - Azure Blob
  - GCS
- Retention: 30 Days

---

## Disaster Recovery

Document failure handling:

1. Failure
2. Restore backup
3. Run migration
4. Restart containers
5. Verify health
6. Resume traffic

Recovery objectives:

| Metric | Target   |
| ------ | -------- |
| RTO    | < 30 min |
| RPO    | < 15 min |

---

## Deployment Checklist

Before release:

- Database migration completed
- Environment variables configured
- SSL installed
- Secrets loaded
- Tests passed
- Coverage > 80%
- Health endpoint responding
- OpenAPI published
- Logs verified

---

## Rollback

### Rollback application

```bash
docker compose down
```

Deploy previous image:

```bash
docker compose up
```

### Rollback database

```bash
npx prisma migrate resolve
```

---

## CI/CD Flow

Developer:

- Git Push

GitHub Actions:

1. Run Tests
2. Coverage
3. Docker Build
4. Push Image
5. Deploy
6. Health Check
7. Success

---

## Production Folder

`deployment/`

- `docker-compose.yml`
- `Dockerfile`
- `.env.example`

`docs/`

- `deployment/deployment-guide.md`

---

## Recommended Production Enhancements

1. **Secrets Management**

Instead of storing secrets in `.env`, use a dedicated secrets manager:

- AWS Secrets Manager
- Azure Key Vault
- HashiCorp Vault
- Google Secret Manager

The application should retrieve secrets at startup rather than embedding them in containers.

2. **Container Security**

- Run containers as a non-root user
- Use minimal base images (e.g., Alpine/Distroless where appropriate)
- Scan images regularly with Trivy before deployment

3. **Zero-Downtime Deployments**

Adopt rolling or blue-green deployments behind a load balancer so new versions are deployed without interrupting users.

- Verify health checks before shifting production traffic.
