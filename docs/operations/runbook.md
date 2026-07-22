# Runbook

## Incident 1

### API Down

**Check**

docker ps

**Restart**

docker compose restart app

**Verify**

GET /health

---

## Incident 2

### Database Down

**Verify**

docker ps

**Connect**

docker exec -it postgres psql

**Restart**

docker compose restart postgres

---

## Incident 3

### Redis Down

**Restart**

docker compose restart redis

---

## Incident 4

### Digilocker Failure

**Symptoms**

Circuit Breaker OPEN

**Action**

- Check vendor status page
- Disable vendor in YAML if required
- Enable fallback provider if available
- Reset circuit breaker after recovery

---

## Incident 5

### AML Failure

**Symptoms**

AML timeout

**Action**

- Retry screening
- Check webhook queue
- Verify HMAC secret
- Review vendor logs

---

## Incident 6

### Workflow Stuck

**Check**

Workflow State

↓

Timer Queue

↓

Retry Queue

↓

Audit Events

**Restart worker if needed.**
