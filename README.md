# OAuth Field Guide

**Know what it takes to launch an OAuth integration before you start building.**

OAuth Field Guide is an AI-powered research platform that helps developers and AI agent builders understand how to register, configure, authorize, and distribute OAuth applications across different providers.

Instead of navigating fragmented documentation, developers receive structured, source-backed implementation guides that explain setup requirements, approval timelines, costs, potential blockers, and actionable next steps.

## The Problem

Building an OAuth integration is rarely just about obtaining a client ID and client secret. Depending on the provider, developers may encounter sensitive scope verification, administrator permissions, application reviews, security assessments, and distribution restrictions.

These requirements are often scattered across multiple documentation pages, making it difficult to estimate the effort required before starting an integration.

OAuth Field Guide brings this information into a single, actionable research experience.

## Demo

- **Live deployment:** Coming soon
- **Local application:** http://localhost:3000
- **Demo walkthrough:** [DEMO_SCRIPT.md](DEMO_SCRIPT.md)

## Core Features

### 1. OAuth Guide Library

Explore structured OAuth setup guides for popular platforms:

| Provider | Difficulty | Research status |
|---|---|---|
| GitHub | 1/5 | Researched |
| Notion | 2/5 | Researched |
| Slack | 3/5 | Researched |
| Google | 4/5 | Researched |
| Salesforce | Pending | Research placeholder |

The library includes search, difficulty filters, provider categorization, and detailed setup guidance.

### 2. AI-Powered Live Research

Enter a public application name or website URL to generate a customized OAuth setup guide.

The research pipeline uses Groq's GPT-OSS 120B model with browser search capabilities to discover provider documentation, extract relevant information, and generate structured guidance.

Research progress is streamed to the frontend in real time, including discovered sources, processing stages, warnings, and completion status.

### 3. Structured Implementation Guides

Each researched guide provides:

- OAuth authentication type
- Implementation difficulty and reasoning
- Estimated setup and approval timelines
- Pricing and potential costs
- Registration requirements
- Step-by-step configuration instructions
- Common pitfalls and approval blockers
- Agent versus human responsibilities
- Source-backed evidence
- Managed OAuth alternatives

### 4. Evidence and Confidence Tracking

Every evidence entry includes a confidence classification to distinguish documented information from assumptions and unresolved questions.

| Confidence | Meaning |
|---|---|
| Tested | Directly observed through hands-on testing |
| Docs | Attributed to provider documentation |
| Inferred | Reasoned estimate or conclusion |
| Unknown | Insufficient supporting evidence |

The research agent does not label generated claims as hands-on tested. Retrieved source URLs are checked against available research results, and unsupported citations are removed.

URL matching establishes source provenance, not independent proof of factual accuracy.

### 5. Agent and Human Handoffs

The platform explicitly separates tasks an AI agent can assist with from actions requiring human authorization.

**Agent responsibilities:**

- Discover and analyze documentation
- Identify OAuth requirements and scopes
- Prepare configuration instructions
- Highlight potential approval blockers
- Generate implementation checklists

**Human responsibilities:**

- Create provider accounts
- Generate and manage credentials
- Grant consent and administrator permissions
- Complete compliance requirements
- Submit applications for provider approval

### 6. Persistent and Shareable Guides

Generated guides are designed to be stored in Supabase using PostgreSQL and JSONB rather than relying on temporary server-side files.

Each generated guide receives a unique URL that can be reopened and shared.

The application also supports Markdown export, copying guide content, and link sharing.

## System Architecture

```mermaid
flowchart TD
    A[Developer / AI Agent Builder] --> B[Next.js Frontend]
    B --> C[Research API]
    C --> D[Groq Responses API]
    D --> E[Browser Search and Documentation]
    E --> F[Source Extraction]
    F --> G[Structured Guide Generation]
    G --> H[Zod Schema Validation]
    H --> I[Evidence and Confidence Checks]
    I --> J[Supabase PostgreSQL]
    J --> K[Shareable Guide Page]
    C -. Real-time SSE Progress .-> B
```

The architecture separates research, structured extraction, validation, persistence, and presentation, allowing individual components to evolve independently.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 App Router, React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js API Routes |
| AI Model | Groq — GPT-OSS 120B |
| Research | Groq Browser Search |
| Structured Validation | Zod |
| Database | Supabase PostgreSQL |
| Data Storage | JSONB and static JSON |
| Real-time Communication | Server-Sent Events (SSE) |
| Deployment Target | Vercel |
| Version Control | Git and GitHub |

## Research Workflow

1. Accept an application name or public website URL.
2. Discover relevant provider documentation using browser search.
3. Extract available documentation and source URLs.
4. Generate a structured OAuth implementation guide.
5. Validate the generated output against the Zod schema.
6. Check evidence provenance and identify unsupported information.
7. Flag uncertainty and incomplete research.
8. Persist the validated guide in Supabase.
9. Return a shareable guide URL.

The application streams research events throughout this process so developers can understand what the system is doing rather than waiting for an opaque AI-generated response.

## Difficulty Scoring

The difficulty score represents the effort required to launch an OAuth integration, not simply create credentials.

| Score | Classification | Criteria |
|---|---|---|
| 1 | Basic | Standard registration and consent |
| 2 | Moderate | Additional configuration or permissions |
| 3 | Advanced | Distribution restrictions, administrator requirements, or mandatory paid tiers |
| 4 | Complex | Formal application review, sensitive scope verification, or significant mandatory waiting periods |
| 5 | Enterprise | Restricted scopes, security assessments, or substantial compliance requirements |

The scoring system considers the highest applicable blocker.

When documentation is insufficient, the research agent uses a provisional difficulty score and explains the uncertainty.

Paid-tier and waiting-period criteria are manual rubric guidelines and are not independently enforced by the current implementation.

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- Groq API account
- Supabase project

### 1. Clone the repository

```bash
git clone <repository-url>
cd oauth-guides
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
LLM_API_KEY=your_groq_api_key
LLM_MODEL=openai/gpt-oss-120b

SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_secret_key
```

The Groq API key enables live research. Supabase credentials enable persistent generated-guide storage.

All credentials must remain server-side. Never commit `.env.local` or expose the Supabase secret key through public environment variables.

### 4. Configure the database

Open the Supabase SQL Editor and execute:

```sql
CREATE TABLE IF NOT EXISTS public.generated_guides (
    slug TEXT PRIMARY KEY,
    app_name TEXT NOT NULL,
    guide JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.generated_guides
ENABLE ROW LEVEL SECURITY;
```

Database operations are performed through the trusted server-side Supabase client. Public write access is not required.

### 5. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

### 6. Run production checks

```bash
npm run typecheck
npm run build
npm start
```

## Application Routes

| Route | Purpose |
|---|---|
| `/` | Searchable OAuth guide library |
| `/generate` | AI-powered live research |
| `/guides/[slug]` | Detailed OAuth implementation guide |
| `/api/generate` | Streaming research API |
| `/about` | Project methodology and information |

Generated guides can also be accessed through:

```text
/guides/[slug]?source=generated
```

## Key Engineering Decisions

### Evidence Over Hallucination

The application prioritizes traceable documentation over unsupported completeness. Missing information is explicitly marked as uncertain instead of being fabricated.

### Structured Outputs

Zod schema validation ensures that generated guides follow a consistent structure before persistence and rendering.

### Transparent Research

Server-Sent Events provide real-time visibility into research stages, discovered sources, warnings, and completion status.

### Durable Persistence

Supabase replaces local generated-guide storage to support persistent sharing across application restarts and serverless deployments.

Static seed guides remain available through bundled JSON files.

### Graceful Handling of Uncertainty

Incomplete research is explicitly identified, allowing developers to distinguish actionable information from areas requiring additional investigation.

### Managed OAuth Alternatives

Where relevant, guides highlight managed OAuth solutions that may reduce implementation effort while introducing third-party dependencies and reduced configuration control.

## Validation and Testing

| Validation | Status |
|---|---|
| TypeScript type checking | Passed |
| Next.js production build | Passed |
| Production server startup | Passed |
| Research frontend rendering | Passed |
| Supabase database connectivity | Passed |
| Direct Supabase write operation | Passed |
| Complete research-to-database workflow | Pending |
| Public deployment verification | Pending |
| Hands-on provider approval testing | Pending |

### Research Evidence

The four researched seed guides contain 158 evidence entries.

| Classification | Entries |
|---|---:|
| Documented | 114 |
| Inferred | 15 |
| Unknown | 29 |
| Hands-on tested | 0 |
| Total | 158 |

These figures represent evidence entries rather than necessarily distinct claims. Manual source revalidation remains pending.

Additional research and validation materials:

- [Research Notes](research/NOTES.md)
- [Validation Checklist](research/VALIDATION.md)
- [Demo Script](DEMO_SCRIPT.md)

## Current Limitations

- Live research depends on Groq API availability and rate limits. HTTP 429 responses have been encountered during testing.
- The complete research-to-database workflow remains to be verified after the API rate-limit issue is resolved.
- Provider approval submissions and actual approval timelines have not been tested.
- Documentation and provider policies may change over time.
- Source URL verification does not independently establish factual correctness.
- Generated guides may be incomplete for providers with limited public documentation.
- Production authentication, application-level rate limiting, and spending controls are not yet implemented.
- The research deadline is best effort rather than a guaranteed response time.

## Future Improvements

- Research caching and duplicate request prevention
- Rate-limit-aware retries and token optimization
- Independent source and claim verification
- Expanded OAuth provider coverage
- Guide freshness monitoring
- Provider-specific configuration checklists
- Exportable integration configuration templates
- Authentication and per-user usage limits
- Research cost and performance observability

## Project Philosophy

OAuth Field Guide is not intended to replace official provider documentation or automate sensitive account actions.

Its purpose is to reduce research friction, expose hidden implementation requirements, and help developers understand the path from OAuth application registration to production readiness.

**Research faster. Understand the blockers. Build with confidence.**

---

Built by **Md Absaar** as part of the APM Integrations take-home assignment.