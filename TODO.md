# TODO - Workflow Timers (Steps 7.1 - 7.11)

- [ ] Inspect `TransitionRules` to map each timer type to a valid `(state,event)` transition
- [ ] Update `prisma/schema.prisma` with `WorkflowTimer` model (STEP 7.1)
- [ ] Create timer module files under `src/application/timers/` (STEP 7.2 - 7.5)
- [ ] Implement `TimerService` and `TimerWorker` (STEP 7.6 - 7.7)
- [ ] Wire polling worker startup in `src/server.ts` or `src/app.ts` (STEP 7.8)
- [ ] Integrate timer scheduling into workflow start in `src/application/workflow/WorkflowEngine.ts` (STEP 7.10)
- [ ] Connect timer execution to state machine transitions (STEP 7.9)
- [ ] Add Jest unit tests under `tests/unit/timers/TimerService.test.ts` (STEP 7.11)
- [ ] Run `npx prisma migrate dev --name add_workflow_timer`
- [ ] Run unit tests `npm test`

