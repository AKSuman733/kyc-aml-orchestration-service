## TODO: Digilocker Tests

- [ ] Expand `tests/unit/digilocker/DigilockerAdapter.test.ts` to include total 15 unit tests:
  - OAuth authentication
  - Refresh token
  - Revoke token
  - Fetch document
  - Signature validation
  - Invalid token
  - Timeout
  - Retry
  - Authentication error
  - Validation error
  - Permanent error
  - Transient error
  - Rate limit
  - Unknown error
  - Result normalization
- [ ] Keep existing tests (`initiate verification`, `health`) and add remaining cases in the same file.
- [ ] Run `npm test` to ensure Jest passes.

