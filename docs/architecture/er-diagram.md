# Entity Relationship Diagram

```mermaid
erDiagram

CUSTOMER ||--o{ VERIFICATION : has

CUSTOMER ||--o{ DOCUMENT : uploads

CUSTOMER ||--o{ AUDIT_EVENT : generates

VERIFICATION ||--o{ WORKFLOW_STEP : contains

VERIFICATION ||--o{ AML_RESULT : produces

VERIFICATION ||--|| RISK_SCORE : calculates

DOCUMENT ||--|| ENCRYPTION_KEY : protected_by

CUSTOMER {

string id

string name

string email

}

VERIFICATION {

string id

string tier

string state

}

DOCUMENT {

string id

string type

string storageKey

}

AUDIT_EVENT {

string id

string hash

}

AML_RESULT {

string id

string status

}

RISK_SCORE {

int score

string level

}

```
