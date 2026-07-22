# Scenario 4

```mermaid
sequenceDiagram

Workflow->>AML: Screen

AML-->>Workflow: Match

Workflow->>Alert: Create Alert

Alert->>Analyst: Review

Analyst-->>Workflow: Clear

Workflow->>STR: Draft Report
```
