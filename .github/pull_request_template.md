## What

<!-- What does this PR do? Closes #__ -->

## Screenshots / recording

<!-- Required for anything visual: before/after screenshots or a short screen recording. -->

## Checklist

- [ ] `npm run lint && npm run typecheck && npm run build` pass locally
- [ ] Schema changes include a migration (`npm run db:migrate`) and, if relevant, a seed update
- [ ] Server actions/route handlers check permissions on the server, not just in the UI
- [ ] Inputs are validated with Zod
