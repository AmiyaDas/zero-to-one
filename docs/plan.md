# AI Product Validator - Master Plan

## 1. Vision

### Problem
Turning an idea into something worth building is slow. Founders spend days researching competitors, validating demand, writing PRDs, designing MVPs and planning architecture.

### Solution
AI Product Validator converts a single product idea into a build-ready startup plan in under 10 minutes using an adaptive AI interview and structured analysis.

### Guiding Principles
- Demo-first, not production-first.
- AI powers the workflow, not a chat UI.
- Every AI response is structured JSON.
- One orchestrator coordinates the workflow.
- One database (Supabase/Postgres).

---

## 2. User Journey

Idea
→ Adaptive Interview
→ Normalized Idea JSON
→ Validation
→ Dashboard
→ Build-ready Artifacts

---

## 3. Product Features

### Adaptive Interview
Collect only missing information until enough confidence is reached.

### Validation
Generate:
- Validation score
- Confidence
- Key assumptions
- Risks
- Next experiments

### Market
- Market demand
- TAM/SAM/SOM estimates
- Trends

### Competitors
- Direct & indirect competitors
- SWOT
- Differentiation

### Customer
- ICP
- Personas
- Jobs To Be Done

### Business
- Pricing
- Revenue model
- Go-to-market

### Technical
- Suggested architecture
- Database entities
- API endpoints
- Tech stack

### UX
- MVP feature list
- User flow
- Screen inventory

### Exports
Generate:
- PRD
- Roadmap
- Architecture
- API specification
- Database schema
- Codex implementation prompt

---

## 4. AI Architecture

Frontend
↓
Next.js API
↓
AI Orchestrator
↓
Interview, Market, Competitor, Customer, Business, Technical, UX, Risk modules
↓
Validation Report

For the MVP these modules may be implemented inside a single orchestrated OpenAI call. They should expose separate logical responsibilities so they can later become independent agents without changing the UI.

---

## 5. Tech Stack

Frontend
- Next.js
- Tailwind CSS
- shadcn/ui
- React Flow
- Recharts

Backend
- Next.js Route Handlers

AI
- OpenAI Responses API
- Zod structured outputs

Database
- Supabase (managed PostgreSQL)

Hosting
- Vercel

---

## 6. Implementation Phases

### Phase 1
- Project setup
- Landing page
- Design system
- Idea submission

### Phase 2
- Interview
- Orchestrator
- Shared schemas

### Phase 3
- Validation modules
- Dashboard

### Phase 4
- Artifact generation

### Phase 5
- UI polish
- Demo optimization

---

## 7. Guardrails

Do NOT build:
- Chatbot interface
- Authentication
- Payments
- Teams
- Notifications
- History
- Redis
- Vector database
- Background workers
- Microservices

Focus on:
- Great UX
- Fast generation
- Structured outputs
- Beautiful dashboard
- Strong demo

---

## 8. Definition of Done

A judge should be able to:
1. Enter an idea.
2. Complete a short interview.
3. See a polished validation dashboard.
4. Export a PRD, roadmap, architecture and implementation prompt.
5. Believe they could start building immediately.

## References

See:
- TASKS.md
- ARCHITECTURE.md
- AGENTS.md
- SCHEMAS.md
- PROMPTS.md
- DEMO.md
