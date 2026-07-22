# Scenario 3

```mermaid
sequenceDiagram

Customer->>RiskEngine: Calculate

RiskEngine-->>Workflow: Score 75

Workflow->>EDD: Start

EDD-->>Workflow: Complete
```
