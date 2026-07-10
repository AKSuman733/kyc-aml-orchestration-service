# TODO

- [x] Step 4.1: Prisma AuditEvent model already includes `previousHash` and `currentHash` (schema aligned).
- [ ] Step 4.2: Create folder `src/domain/audit/` with `HashChainService.ts`, `HashGenerator.ts`, `HashVerifier.ts`, `AuditChainException.ts`.
- [ ] Step 4.3: Implement `HashGenerator` exactly matching formula from spec (sha256 of concatenated fields).
- [ ] Step 4.4: Implement `HashChainService` createHash(event, previousHash).
- [ ] Step 4.5: Update audit persistence flow: use `repository.lastHash(customerId)`, set `event.previousHash/currentHash`, then `repository.save(event)`.
- [ ] Step 4.6: Implement `HashVerifier.verify(events)` chaining previous hashes starting from "".
- [ ] Step 4.7: Add repository method `verifyChain(customerId)` that loads events and returns verifier.verify(events).
- [ ] Step 4.8: Add `AuditChainException` and throw `
