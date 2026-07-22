# Monitoring Guide

The Enterprise KYC Platform should expose metrics, structured logs, and health endpoints for operational visibility.

Monitoring stack:

- Prometheus
- Grafana
- Loki / ELK
- Alertmanager

---

## Metrics

Expose:

GET /metrics

using Prometheus.

Install

npm install prom-client

Example metrics

```ts
import client from "prom-client";

export const verificationCounter = new client.Counter({
  name: "verification_total",

  help: "Total verifications",
});
```

---

## Recommended Metrics

### API

- http_requests_total
- http_request_duration
- http_errors_total

### Workflow

- workflow_started_total
- workflow_completed_total
- workflow_failed_total

### Vendor

- digilocker_latency
- ckyc_latency
- aml_latency
- video_kyc_latency

### Database

- database_connections
- database_query_time

### Compliance

- documents_uploaded
- documents_encrypted
- audit_events_written
- erasure_requests
- aml_alerts

---

## Grafana Dashboard

Recommended dashboard

               Grafana

API Latency

Workflow Success

Vendor Latency

Database

Redis

Errors

CPU

Memory

Panels

- Requests/sec
- Error rate
- Workflow completion
- Average verification time
- Risk score distribution
- AML alerts/day

---

## Logging

Use

Pino

Log format

```json
{
  "timestamp": "...",

  "level": "INFO",

  "correlationId": "...",

  "customerId": "...",

  "event": "WORKFLOW_STARTED"
}
```

Never log

- Aadhaar
- PAN
- JWT
- Passwords
- Encryption keys

---

## Alerts

Configure Alertmanager.

Example rules

| Alert           | Trigger                     |
| --------------- | --------------------------- |
| API Down        | Health endpoint unavailable |
| High Error Rate | >5%                         |
| High Latency    | P95 >2s                     |
| Database Down   | Connection lost             |
| Redis Down      | Connection lost             |
| Vendor Failure  | Circuit breaker open        |

---

## Runbook

(See `docs/operations/runbook.md`.)
