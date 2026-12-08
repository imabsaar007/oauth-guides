# Demo script — OAuth App Setup Guides

## Before the walkthrough

Follow [README.md](README.md), start the server and open http://localhost:3000. Configure an OpenAI API key with web search access for the live portion. Keep the terminal available for troubleshooting; do not show the key. The library can be demonstrated without it. See [validation checklist](research/VALIDATION.md) for acceptance checks.

## Two-minute walkthrough

Target duration: about two minutes if generation completes within the configured deadline. Actual latency is unverified; allow extra time for slow requests.

| Time | Action | What to say |
|---|---|---|
| 0:00–0:15 | Open `/`. Show search and difficulty filter. | “Before an agent builder commits to an integration, they need to know the registration effort, approval blockers and who must do what.” |
| 0:15–0:35 | Open Google (4/5). Show setup/approval estimates, gotchas and expand Evidence. | “Google's sensitive-scope path involves formal verification. Restricted scopes can be harder still. The rating describes the intended launch path, and the evidence distinguishes documented facts from estimates.” |
| 0:35–0:50 | Return to library; open GitHub (1/5). Show Agent can do / Human must do and managed alternative. | “Basic GitHub OAuth is simpler, although organization policies may add friction. The agent prepares configuration; the developer owns account access and secrets. A managed app may avoid registration entirely.” |
| 0:50–0:55 | Click Generate, enter `Linear`, submit. | “The library is a starting point. For a missing provider, we research its OAuth documentation on demand.” |
| 0:55–1:50 | Watch streamed progress and discovered links. | “Resolving, fetching docs, extracting, scoring and building are visible. The server validates the guide with Zod and checks citation URLs. Unknowns stay visible; the agent cannot claim hands-on testing.” |
| 1:50–2:00 | Click **Open generated guide →**, expand Evidence, click **Copy link**, paste into another tab on the same host. | “The result uses the same guide format and can be shared or exported as Markdown. Check the sources before acting.” |

If the result arrives early, use the spare time to inspect a citation. If fewer than three cited entries appear, show the warning rather than claiming success. If the request times out or fails, show the error and Retry research control, then finish with a seed guide and its Markdown export. Do not present a seed guide as a live result. If a previous genuine generated guide is available, label it as a prior run. Record the actual outcome and elapsed time in VALIDATION.md.

## Questions a reviewer might ask

- **Why build this instead of linking to provider docs?** Provider docs are the source of truth, but developers need a comparable launch plan: registration, approval, costs, blockers and handoffs in one place.
- **Why four seed guides?** They cover different launch paths: basic OAuth, sensitive scopes, workspace distribution and resource-level permissions. Salesforce is intentionally a stub, not a completed guide.
- **How is difficulty calculated?** The qualitative 1–5 rubric scores the intended launch path, not credential creation alone. See README for the exact agent rubric and proposed paid-tier/wait tie-breakers. Scores are inferred, not measured; the tie-breakers are not enforced in code.
- **How do you prevent hallucinations?** Request evidence per fact, retrieve sources, validate structure with Zod, strip unmatched URLs, forbid tested labels and warn on weak evidence. URL matching is not proof of claim support or official ownership; manual verification is still needed.
- **What happens without official docs?** If no retrieved URLs match, return a partial guide with unknown fields and a provisional difficulty, or surface an error if research fails. Do not invent requirements.
- **What did you actually validate?** The current log records zero hands-on tests and zero factual corrections. Seed documentation labels come from prior research; manual spot checks, GitHub registration and live runs remain pending. No approval submissions were made.
- **Why split agent and human work?** Research and preparation are automatable; credentials, consent, account ownership and compliance decisions require human control.
- **Why show managed OAuth?** A managed client may remove the need to register your own app, but it changes control, quotas, branding and vendor dependency. It is an alternative, not a universal recommendation.
- **Why JSON rather than a database?** It is simple, inspectable and sufficient for a local take-home demo. Durable multi-user hosting needs a database or persistent storage and access controls.
- **How does live research work?** OpenAI web search discovers sources, bounded exact-URL search-backed retrieval gathers evidence, and the model assembles a schema-validated guide. This is not a direct HTTP fetcher. SSE streams progress to the browser.
- **Can it generate any app in under a minute?** It accepts arbitrary public app names/URLs, but coverage and latency are not guaranteed. The server has a 55-second deadline; live acceptance has not been measured.
- **What would you build next?** Complete the validation log, test browser and live API flows, improve official-source and claim-level verification, add durable storage and public-use safeguards, then measure latency and cost.

## Reviewer self-check

- [ ] Install dependencies and open the library.
- [ ] Compare Google and GitHub difficulty and evidence.
- [ ] Generate Linear with a configured key; observe progress and source links.
- [ ] Open the result, inspect three claims, copy the link and reopen it on the same host.
- [ ] Download Markdown; inspect the About page and validation log.

Public deployment and a recorded demo are pending. No live link or recording is fabricated.
