# ARCHITECTURE.md

# System Architecture

## Principles
- Thin UI, orchestration-heavy backend.
- Every AI interaction returns structured JSON.
- Agents are stateless and independently testable.
- The orchestrator is the only component allowed to call agents.

## Flow

Idea
→ Interview
→ Normalized Idea JSON
→ Parallel Agents
→ Result Merger
→ Validation Engine
→ Dashboard
→ Artifact Generator

## Suggested folders

```text
app/
components/
lib/
  ai/
    orchestrator.ts
    schemas.ts
    prompts/
    agents/
      market.ts
      competitor.ts
      customer.ts
      business.ts
      technical.ts
      ux.ts
      risk.ts
services/
tests/
```

## API

POST /api/interview
POST /api/validate
GET  /api/report/:id
POST /api/export

## Shared Schema

IdeaInput
ValidationReport
MarketAnalysis
CompetitorAnalysis
BusinessAnalysis
Roadmap
PRD

## Agent Contract

Input:
- Idea JSON
- Previous agent outputs (when required)

Output:
- Strict JSON
- confidence
- reasoning_summary
- references (optional)

The orchestrator validates schemas before merging.
