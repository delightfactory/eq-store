---
name: quality-gate-review
description: Use before marking any Codex task complete. Reviews functionality, UX, security, performance, maintainability, and testing evidence.
---

# Quality Gate Review Skill

## Goal
Prevent low-quality, incomplete, or risky output from being delivered.

## Required checks
1. Product fit.
2. UX/UI quality.
3. Arabic/RTL readiness.
4. Functionality and edge cases.
5. Data integrity.
6. Security.
7. Performance.
8. Accessibility.
9. Maintainability.
10. Test/build/lint evidence.

## Completion rule
Do not say a task is complete unless:
- You list the commands run.
- You state the result of each command.
- You list what was not tested.
- You list known risks.

## Required output format
- Summary
- Files changed
- Commands run
- Test result
- UX review result
- Risks
- Next recommended step
