# TODO

## Compliance: Data Erasure (Erase Request / Legal Hold)

- [ ] Create domain files:
  - [ ] src/domain/compliance/ErasureRequest.ts
  - [ ] src/domain/compliance/LegalHold.ts
  - [ ] src/domain/compliance/ErasureResult.ts

- [ ] Create application files:
  - [ ] src/application/compliance/DataErasureService.ts
  - [ ] src/application/compliance/LegalHoldService.ts
  - [ ] src/application/compliance/ErasureScheduler.ts
  - [ ] src/domain/ports/compliance/CustomerErasureRepository.ts (repository abstraction)

- [ ] Create presentation files:
  - [ ] src/presentation/controllers/DataComplianceController.ts
  - [ ] src/presentation/routes/compliance.routes.ts

- [x] Wire router into API app (src/presentation/api/app.ts)


- [x] Add unit tests:
  - [x] tests/unit/compliance/DataErasureService.test.ts
  - [x] tests/unit/compliance/DataComplianceController.test.ts

- [x] Run tests: npm test



