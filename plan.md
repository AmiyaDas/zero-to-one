# AI Product Validator — Implementation Plan

## Vision

Transform a raw startup idea into a validated, build-ready product plan in under 10 minutes.

**Principle:** This is **not** a chatbot. AI orchestrates a structured workflow and specialized reasoning agents behind the scenes.

---

# Guiding Principles

- AI is the product, not an add-on.
- Prefer structured outputs (JSON) over prose.
- Every screen should produce an artifact the user can use.
- Keep the experience visual and progressive.
- Optimize for a polished demo over feature count.

---

# High-Level Architecture

```text
User
  ↓
Frontend (Next.js)
  ↓
API
  ↓
AI Orchestrator
  ├── Interview Agent
  ├── Market Agent
  ├── Competitor Agent
  ├── Customer Agent
  ├── Business Agent
  ├── Technical Agent
  ├── Risk Agent
  └── UX Agent
  ↓
Result Merger
  ↓
Database
  ↓
Dashboard + Reports
```

---

# Phase 0 – Project Setup

## Deliverables

- Repository
- CI
- Vercel deployment
- Environment management
- Basic layout
- Authentication (optional unless time permits)

## Done when

- Deploys automatically
- Local setup documented
- One-click run

---

# Phase 1 – Core Validation Flow (Highest Priority)

Goal: Complete end-to-end demo.

Flow:

Idea
→ AI Interview
→ Structured Idea JSON
→ Parallel Agents
→ Validation Dashboard

Implement:

- Landing page
- Validation wizard
- Progress indicator
- AI orchestration
- Dashboard

Artifacts:

- Overall score
- Confidence
- Risks
- Opportunities

---

# Phase 2 – AI Interview

Purpose:

Collect missing information incrementally.

Rules:

- Ask one question at a time.
- Questions depend on previous answers.
- Stop once confidence is sufficient.

Collect:

- Problem
- Customer
- Existing alternatives
- Pricing assumptions
- Success metric

Output:

```json
{
  "problem": "",
  "customer": "",
  "painLevel": "",
  "willingnessToPay": "",
  "assumptions": []
}
```

---

# Phase 3 – Specialized Agents

## Market Agent

Produces:

- Market demand
- TAM/SAM/SOM estimates
- Trends
- Confidence

---

## Competitor Agent

Produces:

- Direct competitors
- Indirect competitors
- Differentiation opportunities
- SWOT

---

## Customer Agent

Produces:

- ICP
- Personas
- Jobs-to-be-done
- Buying triggers

---

## Business Agent

Produces:

- Pricing ideas
- Business model
- Revenue opportunities

---

## Technical Agent

Produces:

- Suggested architecture
- Database entities
- APIs
- Recommended stack

---

## UX Agent

Produces:

- MVP features
- User flow
- Screens

---

## Risk Agent

Produces:

- Biggest risks
- Validation experiments
- Red-team critique
- Investment likelihood

---

# Phase 4 – Dashboard

Sections:

- Overview
- Validation
- Market
- Competition
- ICP
- MVP
- Pricing
- Architecture
- Roadmap
- Export

Use cards, gauges, charts, and expandable panels instead of long paragraphs.

---

# Phase 5 – Build-ready Outputs

Generate:

- PRD
- Roadmap
- Architecture
- Database schema
- API endpoints
- Feature prioritization
- Codex implementation prompt

---

# Phase 6 – Polish

Animations

Progress timeline

Loading states

Dark mode

Responsive layout

Demo data

---

# Suggested Stack

Frontend

- Next.js
- React
- Tailwind
- shadcn/ui
- React Flow
- Recharts

Backend

- Next.js API Routes

AI

- OpenAI Responses API
- Structured Outputs
- Parallel orchestration

Data

- Supabase
- PostgreSQL

Hosting

- Vercel

---

# Guardrails (What NOT to Build)

## Don't

❌ Build a generic chat interface.

❌ Generate huge walls of text.

❌ Chain dozens of prompts sequentially without need.

❌ Let every page call the model independently.

❌ Depend on perfect AI output.

❌ Spend time on authentication before the core flow works.

❌ Add payments.

❌ Add collaboration.

❌ Build a marketplace.

❌ Build mobile apps.

❌ Over-engineer multi-agent infrastructure.

❌ Chase 100% accurate market estimates.

Instead:

✅ Keep outputs structured.

✅ Keep everything demoable.

✅ Make every screen useful.

---

# Testing Strategy

## Unit Tests

Cover:

- Validation logic
- Score calculations
- JSON schema validation
- Prompt parsing
- Result merging

Suggested:

- Vitest
- React Testing Library

---

## Integration Tests

Verify:

- Idea submission
- AI orchestration
- Dashboard rendering
- Export generation

Mock AI responses for deterministic tests.

---

## E2E Tests

Using Playwright.

Critical journeys:

1. Submit idea.
2. Complete interview.
3. Generate validation.
4. View dashboard.
5. Export report.

---

# AI Evaluation Tests

Maintain golden inputs.

Example ideas:

- AI meal planner
- Airbnb for parking
- Teacher lesson planner

Verify:

- JSON schema validity
- No missing sections
- Scores within expected ranges
- Confidence always present

---

# Test Verification Checklist

Before every merge:

- All unit tests pass.
- Integration tests pass.
- Playwright passes.
- Lint passes.
- Typecheck passes.
- Production build succeeds.
- Demo scenario completes without manual fixes.

CI should fail if any of the above fails.

---

# Demo Script (3 Minutes)

1. Enter a startup idea.
2. Complete adaptive interview.
3. Watch specialized agents execute.
4. Show validation dashboard.
5. Open competitor analysis.
6. Show risks and experiments.
7. Generate PRD and roadmap.
8. Export a Codex-ready implementation prompt.

---

# Definition of Done

- Hosted production URL
- Public repository
- Clean UI
- Stable AI orchestration
- Deterministic structured outputs
- Automated tests passing
- Memorable demo
- Judges can explore without guidance

The product should leave users feeling they moved from **idea → validated startup → build-ready plan**, not that they chatted with another AI assistant.
