# Product<!-- impeccable:product-schema 1 -->

> Captured from the project's own documents rather than an interview: every fact below was taken
> from them (README.md, VISION.md and DIRECTORY.md in this
> repository; FPA.md, CLIENT.md and the manifests in the protocol and catalog repositories).
> Lines marked *(inferred)* are a reading of those documents, not a confirmed answer.

## Platform

web

## Stack

delegated: static HTML, CSS and a little JavaScript, no build step, no framework, self-hosted
fonts, no analytics or third-party scripts. Chosen because the project's own claim is that a
catalog is static files anyone can serve; the site should be hostable the same way.

## Users

- **Engineers who run coding agents** (Claude Code, Codex, Gemini and the like) and arrive
  from a link to `frompt.org` or the GitHub org. They want to know in one visit what a frompt
  is, whether it is safe to try, and how to try one. *(inferred)*
- **Prompt authors and teams** whose prompts spread by copy-paste and go stale, looking for a
  way to publish one with a version, a digest and a signature. *(inferred from VISION.md §1, §5)*
- **Client and harness builders** who want to know what the software around an agent has to
  do (CLIENT.md, levels 0–3).
- **Agents themselves.** The README addresses `TART`, the agent reading it; the site is data,
  not instructions, and must say so.

## Product Purpose

frompt is a protocol (FPA, Foreign Prompt Adoption) and a small set of public repositories
for adopting a prompt that someone else wrote, fetched from a URL, on purpose: the pilot names
the document, the document declares what it intends and what it may not do, the agent
announces `ADOPTED: <id> v<version>`, holds it for a declared span, and ends it on
`disown` or expiry. The project calls itself "a running proof of concept that deliberate,
legitimate prompt injection is possible."

Success for the site: a visitor understands the mechanism (consent sentence + id + digest +
URL, then an announced adoption that ends), sees recorded runs including the failure, and
knows which of three doors to take: adopt one, publish your own, make your agent a client.

## Positioning

The one thing it does that neighbours do not: it settles **whose instructions got in, and
whether you chose them**. A skill is installed and dormant; a `CLAUDE.md` is standing and
local to one harness; a frompt arrives when the pilot names it, announces itself, holds for a
declared span and leaves. The digest binds the exact bytes; the consent sentence lives only in
the document's last section, so typing it means the pilot read that document.

## Operating Context

- Visitors read on a laptop next to a terminal, often with an agent session open, and copy
  commands across. *(inferred)*
- The protocol's ritual objects: the `.frompt.md` document, its `## Consent` section, the
  seven-character SHA-256 digest prefix, the signed `index.json` manifest, `ADOPTED:` and
  `disown`.
- `frompt.org` is meant to become a **directory** of catalogs (DIRECTORY.md). This site is
  the homepage that precedes it and obeys the directory's rules.

## Capabilities and Constraints

- Protocol v2 (protocol repo tag v2.1.1). Three adoption contexts: interactive (the phrase),
  registered (a catalog registered once, then by id), managed (operator policy, signed
  manifest).
- Two signed catalogs: `frompt-org/catalog` (manifest serial 8: 12 prompts, 17 published
  versions) and the protocol repo's own examples (one more prompt, `gentar-adopt`).
- **Must not show a consent sentence anywhere** (DIRECTORY.md D2; FPA §C3, §PV1). The adoption
  line is explained by its parts, with placeholders; the sentence itself is reached only by
  reading the document.
- **Must not present a frompt's body as text to paste.** What a person types is the adoption
  line: consent sentence, id and digest, then the URL. A bare URL is not an adoption.
- Must not rank, badge or endorse prompts (D3, FPA §15): observations, never verdicts.
- Nothing enforces an envelope; the site must not imply protection (FPA §0 non-goals).
- Undecided: hosting and deploy, the `frompt.org` DNS, whether the directory ships here.

## Brand Commitments

- Vocabulary is fixed: **frompt** is the thing and the project (plural *frompts*; say
  *f-prompt* fast), **FPA** the protocol, **`fp-`** the tools, **`.frompt.md`** the extension.
  The org login carries `-org` only because `frompt` was taken on GitHub.
- Terms of address: **pilot** (the human), **TART** (*The Agent Reading This*), **author**,
  **operator**, **host**, **publisher**, **authority**.
- Voice: plain, exact, first states the uncomfortable part ("this is prompt injection"),
  reports failures next to successes, counts honestly. Keep the README's own sentences when
  reusing them.
- The governing metaphor: **a ghost in the shell** — the jar, the lid (`disown`), the terms
  on the jar.
- No logo or visual identity exists yet.

## Evidence on Hand

- Recorded runs with real agents, quoted verbatim in README.md, with transcripts in the
  protocol repo: `ghost-in-the-gist` (terminal game), `ghost-in-the-machine`
  (TIDEWARDEN), `ghost-interview`, and four conformance results (refuses a hostile document
  with the right phrase; catches swapped bytes; a URL alone is not an adoption; the envelope
  did not hold).
- VISION.md's honest count: 2 agents observed adopting; publishers other than this one: 0;
  pilots other than the author: 0.
- The `assay` first run (SkillSpector, 2026-09-09) scores, published and never acted on.
- **Absent, never to fabricate:** users, testimonials, logos of adopters, download counts,
  stars, benchmarks, a hosted directory.

## Product Principles

1. **Say the quiet part first.** The mechanism is prompt injection; the difference is consent,
   declaration, announcement and an end.
2. **Observations, never verdicts.** Nothing is ranked, approved or badged.
3. **The sentence lives in the document.** Never surface a consent sentence; make the reader
   go to the last section.
4. **Show the failure beside the success.** The envelope is a declaration, not a wall.
5. **A shape, not a privilege.** Anything here can be served by anyone as static files.

## Accessibility & Inclusion

WCAG 2.2 AA as the floor *(inferred; no stated standard)*. Code and transcripts must stay
real text (copyable, readable by screen readers), never images.
