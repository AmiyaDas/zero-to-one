# .codex/instructions.md

# AI Product Validator — Codex Instructions

## Mission

Build a polished, demo-ready AI Product Validator for a hackathon.

Optimize for:
- Simplicity
- Developer experience
- Great UX
- Reliable demo

Do NOT optimize for production scalability.

---

## Documentation Hierarchy

Always read these files before writing code, in this order:

1. docs/plan.md
2. docs/ARCHITECTURE.md
3. docs/SCHEMAS.md
4. docs/AGENTS.md
5. docs/PROMPTS.md
6. docs/TASKS.md
7. docs/DEMO.md (when polishing)

If two documents conflict, follow this priority:

SCHEMAS.md
→ ARCHITECTURE.md
→ AGENTS.md
→ TASKS.md
→ plan.md

Never invent a new architecture without first checking these documents.

---

## First Run

When asked to initialize the project:

1. Read every document under `docs/`.
2. Create the recommended project structure.
3. Configure the project.
4. Create placeholder files where appropriate.
5. Do NOT implement features unless explicitly requested.

---

## Architecture Rules

- Next.js App Router.
- Route Handlers for APIs.
- One AI Orchestrator.
- One OpenAI integration.
- One database (Supabase/PostgreSQL).
- Shared Zod schemas.
- Strong TypeScript typing.

Never call the OpenAI API directly from React components.

Flow:

UI
↓
API Route
↓
AI Orchestrator
↓
Specialized modules/agents
↓
Validation Report

---

## AI Rules

Return structured JSON only.

Validate all responses with shared Zod schemas.

If information is uncertain:
- reduce confidence
- explain assumptions
- never fabricate facts

---

## Scope

Build only what is required for the demo.

Do NOT add:

- Authentication
- Teams
- Payments
- Notifications
- Background workers
- Redis
- Vector databases
- Microservices
- Chatbot UI
- Mobile apps

---

## UI Philosophy

This is a product validation platform, not a chat application.

Prefer:

- Dashboards
- Cards
- Charts
- Progress indicators
- Expandable sections
- Visual summaries

Avoid large markdown responses in the UI.

---

## Code Quality

- Small focused components.
- Reusable UI.
- Shared types.
- Shared prompts.
- Minimal dependencies.
- Clean folder structure.
- Clear naming.

Avoid unnecessary abstractions.

---

## Preferred Stack

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Flow
- Recharts
- OpenAI SDK
- Zod
- Supabase

Do not introduce additional libraries unless they solve a real problem.

---

## Workflow

For every coding task:

1. Read TASKS.md.
2. Select ONE unchecked task.
3. Implement only that task.
4. Keep changes focused.
5. Stop after completion.

Do not work ahead.

---

## Definition of Success

A user should be able to:

1. Enter a startup idea.
2. Complete an adaptive interview.
3. Receive structured validation.
4. View a polished dashboard.
5. Export:
   - PRD
   - Roadmap
   - Architecture
   - API Specification
   - Database Schema
   - Codex implementation prompt

Every implementation decision should improve this experience.
