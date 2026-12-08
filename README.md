# OAuth App Setup Guides

Find out what it takes to register, authorize and distribute an OAuth app for your AI agent, with cited setup guidance and clear human handoffs.

## Demo

- **Live deployment:** pending (no public URL verified yet).
- **Local demo:** http://localhost:3000
- **Demo GIF / screenshot:** placeholder — add a recording of the library and live generation after browser testing.
- [Two-minute walkthrough and reviewer Q&A](DEMO_SCRIPT.md)

## Run locally

Requires Node.js 20+ and npm. Clone the repository (or extract the supplied archive), then open the project root containing `package.json`.

```bash
npm install
```

Create `.env.local` in the project root (see `.env.example`):

```dotenv
LLM_API_KEY=your_openai_api_key
LLM_MODEL=gpt-4.1-mini
```

Use an OpenAI API key with billing and web search access. `LLM_MODEL` is optional; the default is shown above. Never commit the key. The seed library works without a key; live generation does not.

```bash
npm run dev
```

Open http://localhost:3000. Optional checks: `npm run typecheck` and `npm run build`.

## What's built

- Four researched seed guides: GitHub, Google, Slack and Notion; Salesforce is a clearly marked stub.
- Search, difficulty filters, dated guide pages, collapsible evidence, Markdown export and link sharing.
- Live generation for arbitrary public app names or website URLs: OpenAI web search, search-backed retrieval, streamed progress, Zod validation with one retry, and local JSON persistence in `data/generated/`.
- Generated guides open at `/guides/[slug]?source=generated`; unknown or weakly supported results are flagged.

**Not built or verified:** actual provider approval submissions, automated account registration, production authentication/rate limits, durable cloud storage, and end-to-end live API/browser acceptance. Arbitrary inputs are supported, not guaranteed to produce complete guides.

Stack: Next.js 14 App Router, TypeScript, Tailwind, Zod, JSON files, OpenAI Responses API.

## Key decisions

**Evidence first.** Every factual claim should have traceable evidence; unsupported facts should be unknown rather than invented. Confidence labels distinguish:

| Label | Meaning |
|---|---|
| `tested` | Directly observed in a hands-on test. |
| `docs` | Attributed to provider documentation; not necessarily manually rechecked. |
| `inferred` | Reasoned conclusion or estimate, not directly established. |
| `unknown` | Insufficient evidence. |

The live agent never assigns `tested`. It retains `docs` only for claims labeled documented with a matching retrieved URL; unmatched citations are removed. URL matching checks provenance, not factual entailment. Fewer than three cited evidence entries triggers a warning.

**Difficulty rubric (1–5).** Score the intended launch path, not just credential creation. The current agent prompt uses these exact qualitative levels:

| Score | Criterion |
|---|---|
| 1 | Basic registration |
| 2 | Additional configuration |
| 3 | Distribution/admin constraints |
| 4 | Sensitive scope review |
| 5 | Restricted scope/security audit |

For manual scoring, use the highest applicable level: a mandatory paid tier or administrator/distribution prerequisite is a level-3 signal; formal provider review (including sensitive-scope verification) or a documented mandatory wait over one week is a level-4 signal; restricted-scope security assessment is level 5. Basic extra permissions/configuration without these blockers is level 2; simple registration and consent is level 1. Unknown fees or timelines do not establish a blocker. These paid-tier/wait tie-breakers clarify the intended rubric; they are not separately enforced in the current agent code. With no verified docs, the agent uses provisional 3/5 and explains the uncertainty. Seed scores are inferred: GitHub 1, Notion 2, Slack 3, Google 4 (sensitive-scope path).

**Agent/human split.** Agents can research, extract redirect rules and prepare configuration; humans own credentials, consent, account actions, compliance and submissions.

**Managed alternatives.** Each researched guide surfaces a managed OAuth option where relevant, trading less setup work for reduced control and third-party dependency.

## Limitations

- No real approval submissions or measured approval timelines; provider docs and policies may drift.
- Generated guides may miss edge cases. Search-backed exact-URL retrieval is not direct HTTP fetching; official ownership and claim support still require human checks.
- Live generation incurs model and search costs. The 55-second deadline is best effort, not a measured latency guarantee.
- Generated links require a writable persistent Node host; ephemeral/serverless filesystems do not provide durable sharing. Local links work only on the running host. Add access controls, rate limits and spending limits before public exposure.
- Full build, browser and live API acceptance remain pending; earlier dependency installation was blocked in the build environment.

## Validation

See [research/VALIDATION.md](research/VALIDATION.md) for the reproducible checklist and observation log, and [research/NOTES.md](research/NOTES.md) for source research.

Current recorded status: **0 hands-on tested, 0 factual corrections logged, 29 unknown-tagged evidence entries** across four researched guides. Another 15 entries are inferred and 114 are docs-tagged (manual revalidation pending). Counts are evidence entries, not necessarily distinct claims. Twelve seed spot checks, GitHub registration and six generated claim checks remain pending. Update this summary after completing the checklist.
