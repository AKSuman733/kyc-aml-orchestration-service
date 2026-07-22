# Workflow Configuration Guide

The KYC platform uses configuration-driven workflows.

Business teams can:

- Add new KYC tiers
- Change workflow order
- Configure retries
- Add new verification vendors
- Enable/disable steps

without modifying application code.

The WorkflowEngine loads YAML configurations from:

config/workflows/

## Workflow Folder

config/

workflows/

- minimum-kyc.yml
- full-kyc.yml
- edd.yml

Each YAML file defines one workflow.

## Workflow Structure

Example

tier: FULL
timeout: 30m

steps:

- id: upload_pan

  type: DOCUMENT

- id: upload_aadhaar

  type: DOCUMENT

- id: digilocker

  vendor: DIGILOCKER

- id: ckyc

  vendor: CKYC

- id: video

  vendor: VIDEO_KYC

The engine executes steps in order.

## Adding a New Tier

Suppose the business wants PREMIUM KYC.

No code changes.

Simply create

config/workflows/premium.yml

tier: PREMIUM

steps:

- upload_pan

- upload_aadhaar

- digilocker

- ckyc

- video

- aml

- address_verification

Then create a strategy:

```ts
export class PremiumTierStrategy implements WorkflowStrategy {
  load() {
    return workflowLoader.load("premium.yml");
  }
}
```

Register it in your strategy factory. The workflow engine itself remains unchanged.

## Parallel Steps

Sequential

steps:

- pan

- aadhaar

- ckyc

Parallel

parallel:

- pan

- aadhaar

Workflow Engine

↓

await Promise.all(...)

Much faster.

## Conditional Steps

Business rule

Risk > 60

↓

Run AML

guard:

riskScore > 60

Workflow Engine evaluates

if(evaluate(guard)) { ... }

No code changes.

## Retry Policy

```yml
retry:
  attempts: 5
  backoff: exponential
  delay: 5s
```

Instead of retry: 3

This allows changing retry behavior through configuration.

## Timeouts

```yml
timeout: 5m

vendor:
  DIGILOCKER:
    timeout: 20s

workflow:
  timeout: 1h
```

Each level can have its own timeout.

## Adding a Vendor

Current

vendors.yml

```yml
DIGILOCKER:
  adapter: DigilockerAdapter
```

Business wants HyperVerge

↓

Simply add

```yml
HYPERVERGE:
  adapter: HyperVergeAdapter
  timeout: 30s
```

Factory automatically loads it.

No Workflow Engine modification.

## Changing Workflow Order

Current

PAN → AADHAAR → CKYC

Need

AADHAAR → PAN → CKYC

Just swap

```yml
steps:
  - aadhaar
  - pan
  - ckyc
```

Done.

## Disable a Step

enabled: false

Workflow skips it.

Useful during vendor outages.

## Circuit Breaker

Vendor failureThreshold:

```yml
failureThreshold: 5
resetTimeout: 30s
```

Operations team can tune the circuit breaker without changing code.

## Environment Overrides

Development

```yml
timeout: 5s
```

Production

```yml
timeout: 30s
```

Configuration can vary by environment.

## Best Practices

Document recommendations:

- Keep workflows declarative.
- Avoid embedding business logic in YAML.
- Validate configuration before deployment.
- Version control all workflow files.
- Test new workflows in staging before production.

## Example Directory

config/

workflows/

- minimum-kyc.yml
- full-kyc.yml
- edd.yml
- premium.yml

vendors/

vendors.yml

## Configuration Lifecycle

Business Requirement

        │
        ▼

Update YAML
│
▼
Restart Application
│
▼
WorkflowEngine Loads Config
│
▼
New Workflow Active

## Recommended Production Enhancements

1. Configuration Validation

Validate YAML against a JSON Schema before startup:

config/

schemas/

- workflow.schema.json
- vendor.schema.json

Fail fast if configuration is invalid.

2. Version Workflows

Include versions:

```yml
version: 2
tier: FULL
```

This makes it easy to support customers already in older workflow versions while introducing new ones.

3. Hot Reload (Optional)

Instead of restarting the service, monitor the config/ directory and reload workflows dynamically after validation.

This is useful for internal administration systems.
