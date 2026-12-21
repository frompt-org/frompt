# Hub — frompts at an address that does not move

**Status: draft.** Nothing described here is built. This document proposes how a hosted service, **frompt.dev**, serves frompts worldwide the way npm serves packages and a container registry serves images, without becoming something the protocol depends on. The domain split and the registry stance below are settled and already reflected in [`VISION.md`](VISION.md) and [`DIRECTORY.md`](DIRECTORY.md); the rules marked *amended* in [`FPA.md`](https://github.com/frompt-org/protocol/blob/main/FPA.md) wait for the protocol repository.

The design in one sentence: **the hub makes finding, inspecting and updating a frompt effortless, and leaves the decision to let one steer an agent exactly where FPA puts it — with the pilot, or with a policy the operator wrote.**

```
frompt search embedded wasm python
frompt inspect frompt-org/ghost-in-the-gist
frompt adopt   frompt-org/ghost-in-the-gist:v1
```

## 1. Two domains

| Domain | Serves | Read by |
|---|---|---|
| **frompt.dev** | every address an agent fetches: documents, manifests, attestations, revocations, the transparency log, `search.frompt.dev` | agents, the `frompt` CLI, CI |
| **frompt.org** | the standard: FPA, docs, tutorials, examples, the directory of hubs, and a human page for every hosted release | people |

Why this way round:

- **The address is the product.** Once written into a lock file or a policy it can never move. Every `.dev` name is on the browsers' HSTS preload list, so HTTPS is enforced for the whole TLD; that is the property an address that feeds instructions to agents should have.
- **The standard must not live on one operator's registry.** Company hubs and community hubs serve the same protocol. Putting FPA on the domain of the default hub would make the default hub look like the authority. The split mirrors OCI and its registries, and npm's `registry.npmjs.org` versus its website.
- **Machine bytes and human pages never share an origin** (H3). A generic web-fetch tool and the CLI must hash the same bytes.

## 2. Addresses

```
ref        = [hub "/"] namespace "/" id [":" selector] ["@" digest]
hub        = DNS name [":" port]                 ; default: the configured hub, frompt.dev
namespace  = handle / domain                     ; frompt-org | acme.com
handle     = [a-z0-9]+(-[a-z0-9]+)*  (≤ 63)
id         = the document id grammar             ; ghost-in-the-gist
selector   = "latest" / "v" major / version      ; latest | v1 | 1.2.0
version    = major "." minor "." patch ["-" prerelease]
digest     = "sha256:" 64 lowercase hex
```

| Reference | Means |
|---|---|
| `frompt-org/ghost-in-the-gist` | `frompt.dev/frompt-org/ghost-in-the-gist:latest` |
| `…:1.2.0` | exactly this immutable release |
| `…:v1` | the highest stable release with major version 1 |
| `…:1.2.0@sha256:ab…` | this release, and these bytes; disagreement is a refusal |
| `hub.acme.internal/platform/release-review:v3` | the same grammar on a company hub |

A hosted namespace is an ordinary FPA catalog, so the plain catalog paths keep working:

```
https://frompt.dev/frompt-org/index.json                                    signed manifest
https://frompt.dev/frompt-org/prompts/ghost-in-the-gist/1.2.0.frompt.md     immutable document
https://frompt.dev/frompt-org/ghost-in-the-gist:v1                          the same bytes, by selector
```

The selector form answers with the exact document bytes and headers that say what it resolved to (`Frompt-Version`, `Frompt-Digest`, `Frompt-Log-Index`). Headers are claims; the client recomputes.

**Other transports stay valid.** A direct https URL, a file path or `gh:owner/repo@ref` reaches a document with no hub, no certificate and no log. Such an adoption is **interactive only** unless the pilot registered that source with a digest pin. Less safe by construction, not by a warning.

## 3. Releases and selectors

A published release is immutable (FPA §14b) and its version is never reused, including after withdrawal. Every hosted release also records where it came from — source repository, full commit, path — in signed release metadata, and the publishing service checks that the committed file is byte-identical to the upload. The **digest is the identity; the commit is the provenance.**

Selectors are **computed**, never stored:

- `latest` — the highest stable release.
- `vN` — the highest stable release whose major version is `N`.
- Prereleases are reached only by their exact version.
- If the highest matching release is withdrawn, resolution **stops and says why**. It never silently falls back to an older release; the publisher ships a fix forward.
- There is still no range grammar. Named channels (`stable`, `canary`) are reserved in the grammar and not part of this draft: they are a mutable pointer database, and nothing yet needs one.

What a selector means in each adoption context:

| Context | What is bound | When `:v1` moves to a new release |
|---|---|---|
| `interactive` | nothing ahead of time; consent is per digest, per session (C8) | the next adoption resolves, shows the new digest and what changed, and needs the pilot's phrase again |
| `registered` with a selector | the selector, the publisher principal, the custody epoch and a capability limit | followed only under the capability ratchet (H7) |
| `managed` with a selector | the same, in the operator's policy | followed only under the ratchet, and for public side-effecting frompts not at all (H8) |
| any context with a lock | version + full digest | nothing happens; `frompt update --plan` proposes a reviewed change |

So a publisher can refactor `ghost-in-the-gist` and every adopter keeps the same address. Whether new bytes are taken up silently is the adopter's choice, recorded when they chose it, and never implied by the address.

**Pipelines lock.** `frompt lock frompt-org/ghost-in-the-gist:v1` writes `frompt.lock` with the resolved version, full digest, source and catalog identity. CI runs `frompt verify`. Several versions of the same frompt can be live in different pipelines at once.

## 4. What signs what

Four different claims, made by four different parties. Most mistakes in this space come from reading one as another.

| Signer | Claims | Never claims |
|---|---|---|
| **Hub CA** | this key belongs to this publisher principal, for this custody epoch, during this window | anything about the documents |
| **Publisher** | this catalog lists these releases, bytes and declared terms | that the terms are honest |
| **Authority** (assay, run sandbox) | this was observed about this digest, by this method | that it is safe (AT2) |
| **Local operator** | these agents may adopt these documents, in these contexts, within these limits | — this is the only authorization |

**The hub as certificate authority.** frompt.dev certifies publisher keys for its namespaces, with SSH certificates as draft rule M7b already uses: the principal is the namespace's immutable identity, the certificate is short-lived, and it is issued after the publisher proves control of the account (or through trusted publishing from CI with an OIDC identity). A company hub is the CA for its own namespaces. A client may still pin a publisher's plain key instead; the CA is a convenience for rotation, not a requirement.

The TLS comparison holds for identity and stops there. A TLS certificate says *this is acme.com*. It has never said *acme.com's code may run with your privileges* — the browser sandbox does that work. For a frompt the only sandbox is the envelope and the host's permission system, so a CA's signature authorizes nothing (H5).

**Transparency log.** frompt.dev appends every certificate issuance, release, withdrawal, revocation, ownership transfer and takedown to a public append-only Merkle log, with checkpoints cosigned by independent witnesses. Without it, a compromised or coerced hub could serve one target a different document under a perfectly valid signature. Publishers watch their own namespaces the way domain owners watch Certificate Transparency.

**Withdrawal and revocation are different acts.**

- **Withdrawn** (yanked): the release leaves search and selector resolution. Exact-digest pins keep working. The publisher's soft undo.
- **Revoked**: a signed, expiring `revocations.json` names compromised keys, certificates and release digests. Unattended adoption of anything it names stops, including existing pins and cached copies. Clients in `managed` and `registered` fail closed when the list matches, has expired, or rolls back its serial.

The log supplies history; the revocation list supplies a current decision a client can enforce.

## 5. Adoption without a human

An organization cannot have every agent wait for a pilot. FPA already has the context for that — `managed`, a signed manifest verified against a locally held trust root — and the hub makes it practical. The operator writes a policy:

```toml
# Our own hub: internal frompts run unattended, up to local mutation.
[[trust]]
name       = "acme"
ca         = "ssh-ed25519 AAAA…"                  # Acme's CA, held locally (M7)
principals = ["hub.acme.internal/*"]               # single-tenant hub: a wildcard is ours to allow
contexts   = ["managed", "registered", "interactive"]
allow      = ["read:files", "run:shell-ro", "write:files", "vcs:commit"]

# The public hub: two namespaces, context-only and read-only frompts.
[[trust]]
name       = "frompt-public"
ca         = "ssh-ed25519 BBBB…"
principals = ["frompt.dev/frompt-org/*", "frompt.dev/example/*"]
contexts   = ["managed", "registered"]
allow      = ["read:files", "run:shell-ro"]
require    = ["log-inclusion", "revocations"]
```

Rules that make that safe:

- **A trust entry binds a CA key, a principal pattern, contexts and a capability ceiling.** A CA alone authorizes zero documents. On a multi-tenant hub, a hub-wide wildcard (`frompt.dev/*`) is refused: it would let anyone who creates a free account steer your agents.
- **The ceiling is a set of capabilities, not a grade.** Two releases in the same class can ask for different things.
- **Context-only and read-only frompts (C0, C1) may float** under the ratchet: a new release is taken up only if its `allow`, `deny` and `contexts` are not wider than what was authorized.
- **Side effects from a public hub need the exact digest approved locally.** Unattended adoption of a C2–C4 release from a multi-tenant hub requires an envelope-enforcing runtime *and* either a lock pin or a **promotion**: the operator's own countersignature over that upstream digest and its capabilities. Every new digest needs a new promotion, even when its permissions are unchanged — a malicious rewrite can do its damage inside yesterday's permissions. A curating company mirror issues promotions once for the whole organization.
- **Above C1, honesty is not enough.** Unattended adoption beyond read-only needs a runtime that maps the envelope onto host permissions, delegated agents included ([`CLIENT.md`](https://github.com/frompt-org/protocol/blob/main/CLIENT.md) level 2).
- The frompt must itself list the context (AC4b). A policy cannot pull a document into unattended use its author never offered.

## 6. Capability classes

Every release carries a capability class. It describes **exposure, never quality**: a C0 frompt can still bend an agent's judgment badly.

| Class | Exposure | Capabilities |
|---|---|---|
| **C0** | context only | none |
| **C1** | local inspection | `read:files`, `run:shell-ro` |
| **C2** | local mutation | `write:files`, `write:artifact`, `vcs:commit`, `run:shell` |
| **C3** | crosses the machine boundary or brings in code | `net:get`, `net:post`, `vcs:push`, `pkg:install` |
| **C4** | secrets, privilege, or the trust environment | `secrets:read`, editing policies, hooks or trust roots, `adopt:frompt` |
| **U** | not enough evidence to classify | — |

`net:get` is C3: a request can carry data out in its URL, and it brings unvouched text into the agent. `pkg:install` is C3: it runs other people's code. Adopting another frompt is C4: it changes who is steering. `U` sits outside the order and is never treated as C0.

Three columns, published separately and keyed by digest:

- **Declared** — from the author's `allow`, computed by `fp-index` into the signed manifest. The author's bytes are never touched; they are hashed.
- **Detected** — from a static assay (AT4).
- **Observed** — from isolated runs (AT5): the release is adopted by reference agents in a disposable environment with synthetic credentials, instrumented tools and controlled network destinations; attempted and completed actions are recorded separately.

Handling a mismatch:

- The runtime always denies a request outside the effective envelope.
- An **observed** undeclared capability (a reproducible AT5 trace) blocks `managed` and `registered` adoption of that digest, and interactive adoption shows it first and requires `strict` ceremony. It is a recorded fact about the bytes, not a score, so AT2 holds.
- A **detected** mismatch from static analysis is shown prominently in `inspect` and in change review. It never blocks by protocol — static analysis over prose misfires on a document that merely *mentions* `curl` — but a local policy may opt in to treating it as blocking.

## 7. Chaining

- A frompt **MUST NOT** tell the agent to fetch and follow instructions from outside FPA. Permission to read data (`net:get`) is not permission to adopt instructions; doing it anyway is an envelope violation.
- Adopting another frompt through FPA is the capability `adopt:frompt` (C4). Each child is resolved, verified and authorized on its own — the parent lends it no authority — its effective envelope is the intersection of the parent's and its own, depth is bounded, and cycles are refused.

## 8. Names

- A namespace is a **handle** on a hub (`frompt-org`) or a **domain** proven by a DNS TXT record (`acme.com`). A domain namespace is the same identity on any hub.
- Behind every display name sits an immutable principal, and a monotonic **custody epoch**. Transferring a namespace increments the epoch and rotates its keys; every registration, policy and promotion that bound the old epoch fails closed until someone re-approves it. Routine key rotation under the same custody does not.
- Names and namespaces are **never reused**. Deletions leave tombstones.
- Names confusable with an existing one — homoglyphs, edit distance one from a well-known namespace or id — are held for review. `frompt-org` is reserved for the project.
- **Bare names are local aliases.** `frompt adopt ghost-in-the-gist` works because the CLI ships a short, documented alias table mapping first-party names to `frompt.dev/frompt-org/…`, and users and companies add their own. An unknown bare name is an error. Nothing is ever resolved from a search hit or a fuzzy match, and the expanded identity is always shown before consent and stored in every record.

## 9. The frompt CLI

`frompt` is the client people and agents use. The `fp-` tools stay what they are: small, auditable primitives that the conformance suite checks, which `frompt` orchestrates.

```
frompt search <words> [--class C1] [--context managed] [--json]
frompt inspect <ref>          # the preview (FPA §10): identity, digest, provenance, classes in
                              #   three columns, envelope, contexts, attestations, log index
frompt resolve <ref>          # selector → version + digest, nothing else
frompt diff <ref> <ref>       # capability diff, then the document diff
frompt adopt <ref>            # verify, check policy; see below
frompt register <ref>         # record a registration (AC2a), with its pin and ceiling
frompt lock <ref>… | verify | update --plan
frompt lint | publish | withdraw
frompt promote <ref@digest>   # countersign for local unattended use
frompt mirror <src> <dst> [--bundle]
frompt hub serve <dir>        # run a hub
```

`frompt adopt` is `docker run` for frompts with one essential difference: **the caller is often the agent itself**, and an agent cannot consent for its pilot.

- Covered by a registration or policy → verifies signature, certificate, custody epoch, freshness, revocation, log inclusion and digest, writes the adoption record (AC5), and hands the exact bytes to the agent. Exit 0.
- Not covered → prints what the pilot must do and an inspection link, and exits with `consent_required`. The phrase must reach TART from the pilot through a channel the invoking agent does not control: the conversation, as FPA has always required, or a host integration that asks the human directly. A `--consent` argument would prove nothing — an agent that can read the document can type its last line.
- The CLI may show the digest (CE2 allows tooling). It never prints the consent sentence, so the walk to the end of the document survives.

## 10. Search

```
GET https://search.frompt.dev/v1/search?q=embedded+wasm+python&class=C1&context=interactive&limit=10
```

```json
{
  "results": [{
    "ref": "frompt.dev/example/wasm-inspector:1.3.0",
    "digest": "sha256:…",
    "versions": 7,
    "contexts": ["interactive"],
    "class": { "declared": "C1", "detected": "C1", "observed": null },
    "topics": ["wasm", "python", "embedded"],
    "publisher": { "principal": "…", "verified": "dns:example.com", "custody_epoch": 1 },
    "published_at": "…",
    "log_index": 48211,
    "relevance": 0.86
  }]
}
```

- Hybrid retrieval: full text plus embeddings over the manifest and the document body, ranked by **relevance to the query only**, ties broken by identity. The method is published. No popularity weighting, no paid placement.
- **No author prose reaches an agent through search** — no descriptions, no excerpts, no reviews. A sentence labelled untrusted is still a sentence the model reads. Topics come from a controlled vocabulary; names are validated identifiers. An agent meets author text only in `inspect`, under the rules for reading a document it has not adopted.
- The `## Consent` section is removed before indexing and before embedding (D2). Otherwise full-text search is a consent-sentence lookup.
- A hit authorizes nothing (D5). The skill that wraps this endpoint for agents says so, and re-resolves every chosen reference through its catalog.
- Every hub can serve the same API; the CLI queries the hubs it is configured with and merges.

The search service is not a directory. A directory (DIRECTORY.md) stays a signed, unranked list of catalogs and hubs, and keeps D2–D7.

## 11. Change review

The hub's signature feature is not a star count; it is making **changes in steering authority impossible to miss**. Every release page and `frompt diff` lead with what changed in authority, then show the text:

```
release-review   2.3.0 → 2.4.0
  allow     + vcs:push
  deny      − net:post
  contexts  + managed
  class       C2 → C3
  publisher   unchanged (custody epoch 3)
  your policy requires a promotion for 2.4.0
```

A significant change can leave every permission unchanged, so the full document diff is always one step away. Publishers and adopters can subscribe to these notices for the frompts they depend on.

## 12. Running your own hub

Free, Apache-2.0, no account, licence server or telemetry. Three levels:

1. **Static catalog.** The `fp-` tools, a signing key and any file server (object storage, an internal web server, a git forge's pages). Full `managed` support with no running service.
2. **Hub server.** One open-source binary with publishing, a namespace CA, search and assay, backed by local disk or object storage. Point it at an identity provider and every team gets namespaces.
3. **Disconnected mirror.** `frompt mirror --bundle` exports exact bytes, original signatures, attestations, log checkpoints and revocation lists into one archive for an air-gapped network.

A mirror keeps the original catalog identity and freshness floor; it cannot forge a publisher. A company that curates public frompts for unattended use issues **promotions** for chosen digests; the upstream signature and log entry stay attached and the promotion is a separate statement. Re-signing upstream releases as its own creates a different catalog with explicit upstream provenance, never an impersonation.

## 13. The frompt.dev service

| Part | Kind | Does |
|---|---|---|
| document and manifest store | static, CDN | immutable blobs, per-namespace signed manifests, release metadata, attestations |
| selector resolver | edge function | reads the signed manifest, returns exact bytes; never HTML |
| publishing API | dynamic | authenticates, validates, checks the source commit, runs the static assay, issues the short-lived certificate, appends to the log, advances the manifest atomically |
| transparency log | static tiles + one writer | inclusion proofs, witnessed checkpoints |
| revocation list | static, signed by its own key | short expiry, monotonic serial |
| run sandbox | batch | AT5 observations on a queue |
| search | dynamic | hybrid index; adoption never depends on it |
| release pages | static, on frompt.org | document, provenance, classes, change review, history |

Adoption needs only the static half. If every dynamic service is down, cached and CDN-served adoption keeps working.

## 14. Protocol changes

Hub rules go in a separate **FPA Hub Profile**. A plain catalog stays exactly as valid as it is today.

| Rule | Requirement |
|---|---|
| **H1** | Every hosted namespace is a plain FPA catalog, consumable without any hub API. |
| **H2** | A hub never modifies document bytes. Version-to-digest bindings are permanent and versions are never reused; hub-derived data lives in signed metadata or attestations. |
| **H3** | A raw or selector address returns the exact document bytes whatever the request headers say. Human pages live on another origin. |
| **H4** | Selectors resolve deterministically from the signed manifest before authorization. Locks, registrations and adoption records store the resolved version and digest. No ranges; no silent downgrade. |
| **H5** | A CA certificate or hub signature establishes publisher identity only. It never authorizes adoption. |
| **H6** | An unattended trust entry binds a CA key, a principal pattern, contexts and a capability ceiling. A hub-wide wildcard on a multi-tenant hub is refused. |
| **H7** | **Capability ratchet.** A floating registration or policy takes up a new release only if its `allow`, `deny` and `contexts` are no wider than what was authorized. Wider needs renewed authorization. |
| **H8** | Unattended adoption of a C2–C4 release from a multi-tenant hub needs an envelope-enforcing runtime and an exact-digest local authorization: a lock pin or a promotion. |
| **H9** | A namespace transfer increments its custody epoch. Certificates, registrations, policies and promotions bind the epoch; a mismatch fails closed. |
| **H10** | A public multi-tenant hub logs every certificate, release, withdrawal, revocation, transfer and takedown in an append-only log with witnessed checkpoints. `managed` clients verify inclusion. |
| **H11** | A hub publishes a signed, expiring `revocations.json` with a monotonic serial. `managed` and `registered` clients fail closed on a match, an expired list or a rollback. Withdrawal is not revocation. |
| **H12** | Agent-facing discovery returns structured data only: no author prose, reviews, social counts or consent text. Consent sections are excluded from indexing. Results confer no authority. |
| **H13** | Interactive consent given through a tool reaches it through a channel the invoking agent does not control. |
| **H14** | No instructions from outside FPA. Adopting another frompt is `adopt:frompt` (C4): each child verified and authorized on its own, envelopes intersected, depth bounded, cycles refused. |
| **H15** | An observed (AT5) capability outside the declared envelope blocks unattended adoption of that digest. A static detection is shown, and blocks only where local policy says so. |
| **H16** | Mirrors preserve upstream signatures and freshness floors. A promotion or re-signing is a separate statement, never a replacement for the publisher's. |

Amended in FPA:

- **V3** gains the computed selector `vN` beside `latest`. Ranges stay forbidden; named channels stay reserved.
- **M7b** is completed for hubs: trust entries bind principal pattern, custody epoch and ceiling; an authority is usable in `registered` only when pinned to one principal.
- **CE1** adds a floor: a frompt that allows `net:post`, `vcs:push` or `secrets:read` declares `ceremony: strict`.
- **§4** gains the capability `adopt:frompt`; **§15** gains the declared/detected/observed fields and specifies AT5.
- **TERMINOLOGY** gains *hub*, *promotion*, *custody epoch*, *capability class*, and the `frompt` CLI beside the `fp-` tools.
- **VISION** says it plainly: FPA needs no registry; frompt.dev is one operator of one, serving plain catalogs anyone can mirror. **D4** keeps binding directories, which are not hubs.

## 15. Deliberately not built

- **Stars, ratings and written reviews.** Bought reputation is the first thing an attacker acquires; social proof is what a pilot leans on at the moment they should be reading; and moderating reviews costs exactly the effort change review deserves. Release pages link to the publisher's own discussion space instead.
- **Author text in agent-facing results** (H12).
- **Ranges, mutable channels, resolving a bare name from search.**
- **A badge that says safe.** Classes, observations and coverage, never a verdict (AT2).

## 16. Risks

- **Ambient authority.** A C0 frompt can still shape what the agent does next with tools it already has. Classes describe what a frompt asks for, not everything it can influence.
- **Publisher or CA compromise.** Bounded by short-lived certificates, the log, custody epochs, revocation, scoped trust entries and promotions for side effects.
- **False confidence in classes.** Coverage and missing evidence (`U`) are shown as prominently as results.
- **Free hosting attracts abuse.** Rate limits, namespace verification for organizations, and a takedown process that is itself logged.
- **Ceremony erosion.** Tooling makes the digest free. The sentence stays at the end of the document and out of every tool's output.

## 17. First slice

Static, no accounts, built from what already exists:

1. Serve the `frompt-org` catalog at `frompt.dev/frompt-org/…` from object storage, with the selector resolver (H3, H4).
2. `fp-index` emits declared capability classes and the computed selectors into the signed manifest.
3. `frompt` CLI: `search` over manifests, `inspect`, `resolve`, `diff`, `adopt` with the policy gate, `lock`, `verify`, `update --plan`.
4. frompt.org: the spec, the docs, and generated release pages with change review.
5. A second, independently signed example catalog, mirrored offline.

It is done when one scenario passes end to end: a new release of a frompt adds `vcs:push`; search finds it; an interactive pilot sees the change before consenting; an existing lock does not move; and a restricted `managed` agent refuses it.

Then, in order: transparency log and revocation list; the namespace CA with trusted publishing; the search service with embeddings; AT5 run attestations; the hub server.
