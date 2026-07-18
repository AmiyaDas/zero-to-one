# COLLABORATION.md

# Multi-developer Workflow (Codex + VS Code)

## Branch Strategy

main
└── develop
    ├── feature/ui
    ├── feature/interview
    ├── feature/orchestrator
    ├── feature/agents
    ├── feature/dashboard
    ├── feature/testing

## Team Split

### Developer A
- Design system
- Landing page
- Dashboard
- Charts

### Developer B
- AI orchestrator
- API routes
- Schemas
- Validation engine

### Developer C
- Agents
- Prompts
- Structured outputs
- Artifact generation

### Developer D
- Testing
- Playwright
- CI
- Demo polish

## Using Codex

Before starting:
1. Pull latest develop.
2. Read PLAN.md and TASKS.md.
3. Pick unchecked tasks.
4. Ask Codex to implement ONE task at a time.
5. Run tests locally.
6. Commit small changes.
7. Open PR.

## Pull Request Checklist

- Tests added/updated
- Typecheck passes
- Lint passes
- No prompt duplication
- No direct AI calls from UI
- Uses shared schemas

## Daily Merge

Morning:
- Sync develop
- Resolve conflicts

Evening:
- Demo latest build
- Update TASKS.md
- Fix regressions before new features
