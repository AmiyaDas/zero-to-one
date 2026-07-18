
# ARCHITECTURE.md

## Stack

Next.js
↓
Route Handlers
↓
AI Orchestrator
↓
Specialized Agents
↓
Supabase (PostgreSQL)

No Redis.
No Vector DB.
No Message Queue.

## Folder Structure

app/
components/
lib/
  ai/
    orchestrator.ts
    agents/
    prompts/
    schemas.ts

## API

POST /api/interview
POST /api/validate
POST /api/export

The orchestrator is the only layer that invokes the OpenAI API.
