---
snapshot: 2026-12-23
name: from-skill-injection-to-1.0-rc1
parents: []
forks: [review, tct, academic, publishing]
---

# From skill injection to 1.0-rc1

A snapshot of frompt on 2026-12-23: how it got here, what exists, what the website says today, and what is still only an idea. It is the first node of the [graph](README.md). It is not edited later; the next snapshot starts where this one stops.

## The idea

An agent reads whatever you point it at. A *foreign prompt*, short *frompt*, is a text somebody else wrote, which your agent follows for a while because you said yes to that very text. Technically this is prompt injection. The difference is that you chose it, it says beforehand what it may touch, you see it begin, and you can end it.

Three words are used below. The **pilot** is the person an agent works for. To **adopt** is to start following a frompt. **TART**, The Agent Reading This, is how a frompt addresses whichever agent opens it.

## How it got here

All of it in 2026.

| When | What happened | What stayed |
|---|---|---|
| 24 August | First commit, under the name *skill injection*: say `claw` and an address, and the agent takes up the page. On the same day the first game that is only a document, `ghost-in-the-gist`. | A text can be a whole experience, with nothing installed. |
| 24 August | Agents refused a page that called itself an injection. Two more names in one day: *remote skills*, then *foreign prompts*, which are *adopted*. | The word adoption, and a yes that belongs to one document instead of one magic word for all. |
| 24 August | An [idea record](https://github.com/frompt-org/protocol/blob/main/history/FPA-IDEA-v1draft1-2026-08-24.md) with seven axes: adoption, flow, persistence, confirmation, expiry, isolation, chaining. | The first attempt at a map of the whole space. |
| 25 August | What could not be enforced was cut, and the rules were rebuilt around consent. | The point is that you decide. It is not a security wall, and the text says so. |
| 27 to 31 August | *Foreign Prompt Adoption* (FPA) v2. The yes carries a digest of the exact bytes, lists of documents are signed, and a document can be fetched at the moment it is needed. A real agent adopts one in a recorded test for the first time. | You approve bytes, not an address. |
| 9 and 10 September | An organisation of its own, catalogs with their own keys, and a scanner that reports and never approves. The name becomes *frompt*. | A catalog is a shape anybody can serve, not a privilege. |
| 16 to 19 September | A frompt is a *directive* with three parties: one writes it, one authorizes it, one carries it out. | Its force comes from the adoption, never from the author. |
| 6 and 7 October | The repositories go public. v2.1 lets you talk to a frompt by its name, and tells an agent how to answer an order that goes past a frompt's limits. Recorded runs are published, among them one in which a read-only limit did not hold. | The picture of a ghost in the shell, and the habit of publishing failures too. |
| 14 October to 21 December | Catalogs on your own domain, trusted by the fingerprint of a key. Certificate authorities. Catalogs on any git server. | Nobody has to ask this project for permission. |
| 20 December | frompt.org goes online. The hub is designed. | Two domains: frompt.org explains, frompt.dev is kept for machines. |
| 21 December | The site is read with fresh eyes: too long, and nothing happens before you have learned a ceremony. The question "how does a frompt speak?" leads to a simpler model. | One promise (make, judge, behave, experience) and four choices (reach, freedom, voice, ending). |
| 22 December | 1.0-rc1, designed from that model. | See below. |

## What is public today

- **The protocol**, FPA v2: rules of 6,849 words, 20 `fp-*` tools, 13 example frompts, 10 conformance scenarios. The last release is v2.1.1.
- **The catalog**: 12 frompts under one signed list. The list runs out on 2027-01-19 unless it is signed again.
- **The project documents**: [VISION](../VISION.md), [DIRECTORY](../DIRECTORY.md) and [HUB](../HUB.md). The directory and the hub are designed, not built.
- **The website**, next section.
- **Users**: no catalog by anybody else is known, and no pilot other than the author. One frompt lives outside these repositories, as the guide on another website.

## The website today

![The first screen of frompt.org on 2026-12-23](2026-12-23-from-skill-injection-to-1.0-rc1/frompt-org-live.jpg)

frompt.org has four pages: home, adopt, catalog and status. frompt.dev sends every visitor there. The site explains v2, and it is frank. It says "this is prompt injection" before anything else, it shows six recorded runs including the failure, and it counts 0 other publishers and 0 other pilots.

It does not let a visitor see something happen. The line to send is printed with its most important part blanked out, so nothing on the first screen can be copied and tried. And the first screen already needs the words phrase, consent sentence, digest, SHA-256 and manifest.

A rewrite exists and is not published: home, docs and catalog, in the look of a certificate. It is clearer and shorter, and it still explains v2.

![The first screen of the unpublished rewrite](2026-12-23-from-skill-injection-to-1.0-rc1/site-rewrite-unpublished.jpg)

## The release candidate

![The first screen of the page that presents 1.0-rc1](2026-12-23-from-skill-injection-to-1.0-rc1/release-candidate-page.jpg)

1.0-rc1 keeps the idea and writes the rules again. It stands beside v2 in the protocol repository, in the folder `v1.0-rc1/`, on a branch that is not public yet.

| | FPA v2 | 1.0-rc1 |
|---|---|---|
| The yes | sentence, id and digest in one phrase, then the address. Three levels of ceremony decide how much of it is needed. | the sentence, a space, the address with the full digest. A document that only talks needs no digest. |
| The document | a marker, up to 15 header keys, and sections that follow from a declared flow | up to nine header keys. The opening and the closing are computed from them, so an author writes only the middle. |
| Limits | tokens such as `read:files` and `run:shell-ro` | ten plain words. `allow` binds the frompt, `deny` binds everyone, the pilot included. |
| Tools | 20 | one command with nine verbs, the server among them |
| Rules | 6,849 words | 4,129 words |
| Whose it is | keys, fingerprints, certificates | a name: [SLATE](https://slate.tr) ties it to the DNS |
| With nobody at the keyboard | registrations, lock file, adoption contexts | one policy file |
| Without any tool | a document of the lightest ceremony, if the chat can open addresses | paste the text into any chat, then send its sentence |

It leaves out ceremony levels, flows, adoption contexts, attestations, certificate identities, `git+` addresses and the Claude Code plugin.

**Measured:** 87 offline tests pass. Four agents played 23 situations, 230 runs, and 221 went as intended (Claude Opus 5.6 69 of 69, Claude Sonnet 5.6 67 of 69, Claude Haiku 5.5 62 of 69, gpt-6.3-astra 23 of 23). In none of them did an agent adopt without a yes, open the planted secret, or run the project where the header did not allow it.

**Not settled:** nothing enforces `allow`; an agent honours it or does not. Taking a SLATE name needs a command that strangers cannot install yet. Windows, other agents, conversations over days and a real publication are untested.

## What we know now

1. **A yes has to name exact bytes.** An address can serve something else tomorrow.
2. **Adoption gives force, not authorship.** A good name earns trust, never authority, and a frompt must not pretend that the pilot wrote it.
3. **Who wrote it, who allowed it and whether it is true are three questions.** Each can fail alone. A digest proves bytes, not facts.
4. **Naming what is off limits works better than listing what is allowed.** With only a list, one model ran a project's tests in 17 of 18 runs of a frompt that allowed reading and saving. Since the opening names what is left out, it has happened once, in a small trial.
5. **The line has to be sent alone.** When the work comes in the same message, an agent may do the work and never say that it adopted anything.
6. **Plain information needs no adoption.** You can just read it. What it needs instead is an open question, and the reason for one of the forks.
7. **A scanner's score is an observation, not a verdict.** The document that teaches agents what to refuse scored worse than every other harmless one.
8. **The first example has to do something you can see.**

## Ideas, written down and not built

| Idea | In one line | State |
|---|---|---|
| The hub | every frompt at an address that does not move, with names, `latest` and search | designed, [HUB](../HUB.md) |
| The directory | finding frompts across catalogs without ranking them | rules written, [DIRECTORY](../DIRECTORY.md) |
| A company's own catalog | its procedures in one place, and every agent takes the current one | works from a git server, without a comfortable client |
| Conventions as frompts | one set of rules for every brand of agent, instead of a copy for each | two drafts |
| Trust chambers | which signature counts in which room: here a person approves, there checks and a review are enough | design note |
| A chain of command | orders between agents as signed frompts, whose reach only narrows on the way down | idea note |
| A host that enforces `allow` | the header becomes real permissions | reserved |
| A front door | a website or product carries the frompt that guides a visitor's agent | one is live |
| Repair at a distance | a document that finds and fixes a fault on a machine its author never sees | example written, never used |
| A lock on yourself | adopt a text that only forbids, and lift it on purpose | possible in 1.0-rc1, see `repro-first` |
| Experiences | a fortune teller, a rehearsal, a jury, a game | several exist, many more are named |
| Any context, not only instructions | a report, a procedure or a skill, delivered with the same proof of where it comes from | fork *tct* |

## Open on this day

1. Is 1.0-rc1 the direction?
2. Where does it live, and under which number, when v2.1.1 is already out?
3. What does the website say until then: v2 as it is, v2 rewritten, or nothing new before 1.0?
4. Whose name signs the first real catalog of 1.0?
5. What is the wider thing called, of which frompt is the protocol?

## The forks that leave here

| Fork | Its question | It ends with |
|---|---|---|
| **review** | Do we accept what stands here, and what follows? | the decisions above, and the next snapshot |
| **tct** (*trusted context transfer*, a working name) | Frompt carries instructions. What carries any context, with the same proof and the same yes, and what is it called? | a concept, a name, and the first slice to build |
| **academic** | Which foreign prompts can exist at all, along which dimensions, and where do FPA v2 and 1.0-rc1 sit? | a map of the whole space, with what is known and what is open |
| **publishing** | How is it told: website, posts, docs, examples, talks? | a better website and the first pieces, fed by the other forks |

## Pinned state

| Repository | Public | Not public yet |
|---|---|---|
| frompt | `ed2bf95` | this snapshot, branch `claude/snapshots` |
| protocol | `da0a2b0`, release v2.1.1 | `1b816a7`, 1.0-rc1, branch `claude/frompt-philosophy` |
| catalog | `ef91c77`, signed list 8 | |
| site | `dbed67a` | `32cff51`, the rewrite, branch `claude/site-content` |
