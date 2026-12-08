# Phase 5 — Manual guidance validation

Status: **NOT RUN**. Prepared 2026-12-08. Existing confidence labels are inherited, not newly verified. No browser or live-agent tests have been performed for this phase.

## How to record results

- [ ] Open each linked source, confirm it is official and current, and record date, section and a short supporting excerpt.
- [ ] Record PASS / FAIL / UNCLEAR for each claim. A missing statement is UNCLEAR, not PASS.
- [ ] Keep `docs` only when the source supports the precise claim; use `inferred` for reasoned estimates and `unknown` when evidence is insufficient. Use `tested` only for directly observed behavior.
- [ ] For a FAIL, correct the evidence claim and every matching requirement, step, gotcha or summary; split compound claims where needed. Update source URLs and research date only after actual research.
- [ ] Recount evidence entries by confidence and update `validation_status` in the JSON. Counts are entries, not unique facts; duplicate and label-only entries should be cleaned up during review.
- [ ] Never include client secrets, tokens, personal data or unredacted credential screenshots in this file or Git.

## GitHub

0 tested, 22 docs-tagged (manual verification pending), 6 inferred, 7 unknown — see research/VALIDATION.md

### GITHUB-1 — evidence index 0 (zero-based)

- [ ] Claim: https://github.com/settings/applications/new — personal settings → Developer settings → OAuth Apps → New OAuth App.
- Existing confidence: `docs`
- Source: https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app
- Check: Confirm the registration path and actual form entry point.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

### GITHUB-2 — evidence index 6 (zero-based)

- [ ] Claim: Current documentation allows up to ten callback URLs, unlike older single-callback guides.
- Existing confidence: `docs`
- Source: https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps
- Additional source to inspect: https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app
- Check: Check the current maximum callback URLs; distinguish OAuth Apps from GitHub Apps.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

### GITHUB-3 — evidence index 16 (zero-based)

- [ ] Claim: ordinary personal authorization does not appear to require a separate provider review.
- Existing confidence: `inferred`
- Source: https://docs.github.com/en/organizations/managing-oauth-access-to-your-organizations-data/about-oauth-app-access-restrictions
- Check: Check whether ordinary personal authorization needs central review; absence of a review mention is not proof.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

## Google

0 tested, 40 docs-tagged (manual verification pending), 3 inferred, 10 unknown — see research/VALIDATION.md

### GOOGLE-1 — evidence index 14 (zero-based)

- [ ] Claim: Gmail `gmail.send` is sensitive; `gmail.readonly`, `gmail.modify`, `gmail.compose`, `gmail.metadata` and full `https://mail.google.com/` are restricted.
- Existing confidence: `docs`
- Source: https://support.google.com/cloud/answer/13463073
- Additional source to inspect: https://developers.google.com/workspace/gmail/api/auth/scopes
- Check: Compare gmail.send and gmail.readonly classifications.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

### GOOGLE-2 — evidence index 18 (zero-based)

- [ ] Claim: Production sensitive/restricted access triggers verification subject to exceptions.
- Existing confidence: `docs`
- Source: https://support.google.com/cloud/answer/13463073
- Additional source to inspect: https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification
- Check: Check production verification triggers and exceptions for internal/testing use.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

### GOOGLE-3 — evidence index 26 (zero-based)

- [ ] Claim: Restricted data accessible through a third-party server requires an independent security assessment and annual renewal.
- Existing confidence: `docs`
- Source: https://developers.google.com/identity/protocols/oauth2/production-readiness/restricted-scope-verification
- Check: Check precisely when a security assessment and renewal are required.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

## Slack

0 tested, 27 docs-tagged (manual verification pending), 3 inferred, 7 unknown — see research/VALIDATION.md

### SLACK-1 — evidence index 24 (zero-based)

- [ ] Claim: undistributed = one workspace; unlisted distributed = OAuth installations across workspaces; listed = reviewed Marketplace entry.
- Existing confidence: `docs`
- Source: https://docs.slack.dev/app-management/distribution/
- Check: Distinguish single workspace, unlisted distribution and Marketplace listing.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

### SLACK-2 — evidence index 20 (zero-based)

- [ ] Claim: Listing prerequisites include a functional public app, testing outside the development workspace and at least ten active workspaces.
- Existing confidence: `docs`
- Source: https://docs.slack.dev/slack-marketplace/slack-marketplace-review-guide/
- Check: Confirm the active-workspace threshold and whether it applies only to listing.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

### SLACK-3 — evidence index 21 (zero-based)

- [ ] Claim: Preliminary feedback up to ten business days; functional feedback up to ten weeks for new apps, six weeks for updates.
- Existing confidence: `docs`
- Source: https://docs.slack.dev/slack-marketplace/slack-marketplace-review-guide/
- Check: Check current preliminary and functional review estimates; record exact wording.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

## Notion

0 tested, 25 docs-tagged (manual verification pending), 3 inferred, 5 unknown — see research/VALIDATION.md

### NOTION-1 — evidence index 12 (zero-based)

- [ ] Claim: OAuth authorization can begin once client credentials and callback are configured, without Marketplace review.
- Existing confidence: `docs`
- Source: https://developers.notion.com/guides/authorization/overview
- Check: Check whether OAuth authorization requires marketplace approval.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

### NOTION-2 — evidence index 15 (zero-based)

- [ ] Claim: internal connections are workspace-specific; OAuth integrations can target selected workspaces or any workspace.
- Existing confidence: `docs`
- Source: https://developers.notion.com/guides/authorization/overview
- Check: Check internal versus selected/any-workspace connection options.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

### NOTION-3 — evidence index 23 (zero-based)

- [ ] Claim: users must grant page access; wrong workspace or missing resource access can prevent API operations.
- Existing confidence: `docs`
- Source: https://developers.notion.com/guides/authorization/overview
- Check: Confirm page selection and resource access requirements.
- Result / date / supporting section: ___
- Corrected wording / final confidence / affected fields: ___

## GitHub browser registration — hands-on test

- [ ] Sign into your own GitHub account and open https://github.com/settings/applications/new. Record actual navigation and required/optional fields.
- [ ] Create a disposable OAuth App using a homepage you control and a local callback such as `http://localhost:3000/oauth/callback` if accepted. Do not use a production app. Record whether registration succeeds, any fee or review prompt, and elapsed time.
- [ ] Confirm whether client ID is displayed and whether a client secret can be generated; never record its value.
- [ ] Inspect callback configuration and record the number allowed only if actually demonstrated; do not infer maximum from one successful callback.
- [ ] Upgrade only the atomic registration/credential claims actually observed (e.g. evidence indices 0, 2, 5 or the credential portion of 3). Split compound claims before upgrading; token exchange, public distribution and organization approval remain untested unless separately exercised.
- [ ] Delete the disposable app and revoke any generated credentials after testing.

Date / environment: ___
Observed fields and outcome: ___
Elapsed time: ___
Evidence indices upgraded and redacted observation: ___

## Google, Slack and Notion — documentation only

- [ ] Complete the nine checks above for these three providers. Do not submit for verification, Marketplace review or approval. Do not upgrade to tested based on reading docs.

## Live agent — two unfamiliar apps

Suggested inputs: `Linear` and `https://airtable.com` (replace either if already familiar).

- [ ] Configure LLM_API_KEY locally and start npm run dev. Open /generate.
- [ ] For each input, record elapsed time, visible progress, discovered sources, generated URL, cited evidence count, and whether warnings appear when evidence is insufficient. Check no evidence is tagged tested.
- [ ] Open three actual generated claims per app and compare against the cited official pages. Do not prefill expected generated claims. Check official ownership and whether the exact claim is supported, not merely URL matching.
- [ ] Record any unsupported claim as a failure; correct the generated JSON if appropriate and log the pipeline issue separately.
- [ ] Reopen the generated URL and confirm persistence. Record whether the run took under ~60 seconds.

### Linear

Run date / URL / duration / source count / warnings: ___

| Claim copied from output | Source URL and supporting section | PASS/FAIL/UNCLEAR | Corrected claim / confidence |
|---|---|---|---|
| 1. ___ | ___ | ___ | ___ |
| 2. ___ | ___ | ___ | ___ |
| 3. ___ | ___ | ___ | ___ |

### Airtable

Run date / URL / duration / source count / warnings: ___

| Claim copied from output | Source URL and supporting section | PASS/FAIL/UNCLEAR | Corrected claim / confidence |
|---|---|---|---|
| 1. ___ | ___ | ___ | ___ |
| 2. ___ | ___ | ___ | ___ |
| 3. ___ | ___ | ___ | ___ |

## Final validation log

### What I tested
- Pending: GitHub registration, 12 seed documentation checks, two live runs and six generated claim checks.
- Actual observations: ___

### What I corrected
- No factual corrections made in this preparation phase.
- Before → after, file/index, source, date: ___

### What remains uncertain
- GitHub callback limit and central review assumptions; registration fees and marketplace eligibility.
- Google assessment pricing, exact review durations and exceptions.
- Slack current review timing, listing requirements and fees.
- Notion current distribution options, listing review requirements and fees.
- Managed OAuth pricing and limitations across providers.
- Live-agent source support, runtime latency and persistence.
- Existing evidence includes duplicate, compound and label-only entries; counts do not establish factual coverage.
- Additional findings: ___

## Sign-off
- [ ] All 12 seed checks recorded.
- [ ] GitHub observations recorded; only directly tested claims upgraded.
- [ ] Six generated claims checked.
- [ ] Corrections synchronized across guide fields and evidence.
- [ ] Counts updated; run npm run typecheck and npm run build.
- [ ] README links to this file (later phase).

Reviewer / date: ___
