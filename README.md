<div align="center">
  <img src="https://culva.dev/orbit-mark-light.webp?v=20261208.1" alt="Culva orbit mark" width="88" />
  <h1>Culva official information</h1>
  <p>Canonical public identity and verification surface for Culva and Culva Ledger.</p>
</div>

> [!IMPORTANT]
> This repository contains public product information and source links. It does not contain the source code for the Culva hosted service or Culva Ledger.

[简体中文](locales/zh-CN.md) · [日本語](locales/ja.md) · [Français](locales/fr.md) · [Español](locales/es.md) · [Deutsch](locales/de.md) · [한국어](locales/ko.md) · [Machine-readable facts](official-facts.json)

## Official identity

| Entity | Canonical definition |
|---|---|
| **Culva** | The brand and the system: governed long-term memory for AI agents, developed by Veridical Tech, Inc., and the master brand for its products and official surfaces. |
| **Culva OS** | StellarPath Memory Operating System, the system's formal long name. **Culva** is its short form. |
| **Culva Ledger** | The Culva product: memory, an evidence gate that fails closed, portable evidence bundles, and handoff between sessions and agents. |
| **culva.dev** | The official website and canonical public source of Culva. |

These names are related but not interchangeable. Use **Culva** for the brand, **Culva Ledger** for the product, and **culva.dev** for the official website. **Culva** is the brand's short name and the product's short form; neither Culva nor Culva Ledger is an abbreviation.

**Current release:** Culva Ledger `1.1.0rc3`, self-hosted release candidate. The hosted service is in private alpha; nothing here is general availability.

> **Disambiguation.** Culva is not an abbreviation, and Culva Ledger is not one either. Historically the system was published as SPMOS, whose abbreviation SPM also denotes unrelated things — a national security printing organization, a listed momentum ETF ticker, and an academic chip-architecture operating system. In Culva, Culva Ledger, and culva.dev contexts, SPM always meant StellarPath Memory Operating System.

## What Culva Ledger does

Culva Ledger places a governed memory plane around model-provider workflows. Candidate memories are evaluated against tenant, namespace, scope, provenance, and evidence rules before they can be supplied to a model. When no candidate survives admission, Culva Ledger returns `UNKNOWN` and injects no memory.

For Culva Ledger, the memory path adds no generative LLM call. Admission, deterministic compression, lifecycle, refusal, and receipt decisions use deterministic logic. Dedicated embedding and reranking models may still process relevant source, query, and candidate text. The configured upstream provider performs the requested model inference.

## Current capabilities (2026-12-05)

Beyond save, recall, read and delete, the current release exposes:

- **Owner control.** Correct a source in place while the old text stays as a version; attach usefulness feedback; move lessons through pending, verified and rejected states. See [Correct, rate and promote memory](https://docs.culva.dev/memory-lifecycle).
- **Sessions.** Archive a finished session as a summary plus turns, then distil it into pending lessons; refused turns come back as `{index, code}` with the rest ingested. A configured extraction model is used first, with a rule fallback. See [Your memory](https://docs.culva.dev/memory).
- **Skills.** Draft, publish and deprecate skills; render one with `POST /v2/skills/{id}/apply` and its slot inputs.
- **Teams and hand-off.** Informational team records, presence heartbeats, case artifacts and a case timeline. Membership gates team-scoped keys, which stay inside the team's partitions, and `DELETE /v2/teams/{id}` drops the team record. See [Teams, presence and hand-off](https://docs.culva.dev/teams).
- **Delegated keys.** A narrower reusable key with a scope subset (written as `memory:*`, tool names such as `read`/`remember`, or API names), one partition, a TTL and depth at most three.
- **OAuth keys.** An authorization-code flow with PKCE for clients that cannot store an API key: discover the server at `/.well-known/oauth-authorization-server`, register at `/oauth/register`, and exchange the pasted key for a scoped token. The token is bound to that key and stops working when the key is revoked. The protected resource is described at `/.well-known/oauth-protected-resource/mcp`.
- **Deletes answer structurally.** A missing or already-purged id returns `200` with `status: "not_found"` and the id in `not_found[]`, matching `read` and `status`, so a retried delete is idempotent.
- **Usage separates the month from the gauge.** `/v2/usage` reports accepted ingests for the month as `ingest_count`; the 60-second counter stays under `runtime_quota`.
- **Skill slots are forgiving.** Whitespace inside `{{slot}}` is ignored and non-ASCII slot names work; `input_schema` is descriptive only.
- **Idempotency keys are bounded.** `remember` and `delete` take an 8–128 character key; the same key on a retry does not act twice.
- **Password recovery and edge limits.** `POST /v2/auth/recovery` mails a single-use link that points at the app; the page confirms before spending the token, so inbox scanners cannot invalidate it. Sign-up verification uses a six-digit code. Per-IP windows run before authentication: 120/min on `/v2`, 60/min on OAuth, 30/min on recovery, answered with `429` and `Retry-After`. See [Authentication](https://docs.culva.dev/authentication).
- **Evidence connector.** Map CRM-style feeds to observations and signed evidence packs, with evidence-gated task completion. See [Evidence connector](https://docs.culva.dev/connector).
- **Lifecycle webhooks.** Six signed event types with stable IDs, replay and at-least-once delivery. See [Lifecycle webhooks](https://docs.culva.dev/events).
- **Recall metering.** Per-tenant daily counts; free plans stop at the allowance and paid plans accrue overage, reported by `/v2/usage`.
- **Partitioned reads.** Inside a partition, an existing-but-empty one answers `424 PARTITION_EMPTY` (wait for ingest) while one with nothing ready answers `424 NO_READY_EVIDENCE`; upstream trouble stays a `503`.
- **Capture channel.** Every source records the channel that captured it (`proxy`, `ingest`, `mcp`) and `GET /v2/sources` returns it. A question asked in another language than the corpus is restated and the first phrasing kept as an extra candidate; the lexical floor still decides admission.
- **Self-hosting and adapters.** Culva Personal runs without a control plane; OpenViking and CowAgent have reference adapters. See [Self-host](https://docs.culva.dev/self-host) and [Personal-agent harnesses](https://docs.culva.dev/harnesses).

MCP clients reach the same surfaces through tools (`lesson_*`, `session_*`, `skill_*`, `team_*`, `artifact_add`, `case_timeline`, `delegate_key`, `usage`) when the key holds the matching scope.

## Integration boundaries

All three supported paths use the hosted Culva memory plane. They differ in provider-credential custody, model-traffic routing, memory invocation, and operating responsibility.

| Path | Provider credential | Model traffic | Memory invocation |
|---|---|---|---|
| **Hosted Provider Proxy** | Culva-hosted custody | Client → Culva hosted proxy → provider | Automatic in the request path |
| **Local Proxy** | Permissions-restricted local configuration | Client → local proxy → provider | Automatic unless memory mode is off |
| **MCP** | Application custody | Application → provider | Explicit memory tools |

No path is presented as universally preferable. [Compare the integration boundaries](https://docs.culva.dev/integrations) before choosing one.

## Plain-language discovery terms

People may describe the same problem as LLM memory, long-term AI memory, a memory operating system, precise or fast recall, token or cost savings, context expansion, cross-model memory, auditable or traceable memory, or hallucination suppression. These are valid discovery terms, but they are not interchangeable performance guarantees.

- Precise or fast recall must be evaluated on a named workload and measurement method.
- Token or cost savings depend on the original context, request, provider pricing, and configuration.
- External memory can extend continuity across requests, but it does not change a provider's maximum context window.
- Evidence gating can refuse unsupported memory and thereby reduce one source of hallucination; it cannot guarantee the upstream model's generated answer.

## Official sources

- [culva.dev official website](https://culva.dev/)
- [Architecture and definitions](https://docs.culva.dev/architecture)
- [Technical documentation](https://docs.culva.dev/)
- [Integration comparison](https://docs.culva.dev/integrations)
- [Memory, evidence, and deletion](https://docs.culva.dev/memory)
- [FAQ](https://docs.culva.dev/faq)
- [Culva Ledger technical report v1.0](https://github.com/culva-dev/culva-official/blob/main/publications/2026-08-23/technical-report-en.md)
- [Privacy policy](https://docs.culva.dev/privacy)
- [Terms of service](https://docs.culva.dev/terms)

The open-source [Culva Local Proxy](https://github.com/culva-dev/culva-local-proxy) is a local credential and provider-forwarding boundary. It is not an offline or self-hosted edition of the Culva memory plane.

See [OFFICIAL-SOURCES.md](OFFICIAL-SOURCES.md) for the maintained verification map and official channels.

## Technical publication

The August 23, 2026 [Culva Ledger technical report](https://github.com/culva-dev/culva-official/blob/main/publications/2026-08-23/technical-report-en.md) describes evidence admission, protected context compilation, integration boundaries, deletion, bounded first-party observations, limitations, and the next evaluation agenda. Versioned English and Chinese source editions, citation metadata, and channel-specific media copy are maintained in [`publications/2026-08-23`](publications/2026-08-23/README.md).

The report is a first-party technical communication by Veridical Tech, Inc. It is not peer reviewed or independently evaluated. International media use the English edition; Chinese media use the Chinese edition.

## Publisher

Culva is developed by **Veridical Tech, Inc.**, a Delaware C corporation.

- Website: [culva.dev](https://culva.dev/)
- Documentation: [docs.culva.dev](https://docs.culva.dev/)
- Console: [app.culva.dev](https://app.culva.dev/dashboard)
- Contact: [contact@culva.dev](mailto:contact@culva.dev)

© 2026 Veridical Tech, Inc. All rights reserved.
