# Snapshots

A **snapshot** is a node: what was true on one day, written once and not edited afterwards. A **fork** is a line that leaves it: one question, followed on a branch of its own. When forks come home, the next snapshot names the nodes it grew from as its parents.

```mermaid
graph LR
  S1["2026-12-23<br/>from skill injection to 1.0-rc1"]
  S1 --> R["review<br/>what stands, what to decide"]
  S1 --> T["tct<br/>any context, delivered with proof"]
  S1 --> A["academic<br/>the whole space of foreign prompts"]
  S1 --> P["publishing<br/>site, posts, docs, talks"]
  T -.-> A
  A -.-> P
  R -.-> P
```

A solid line is a fork. A dotted line means that one fork feeds another.

| Node | Name | Parents |
|---|---|---|
| 2026-12-23 | [From skill injection to 1.0-rc1](2026-12-23-from-skill-injection-to-1.0-rc1.md) | none |

| Fork | Leaves | Branch | State |
|---|---|---|---|
| review | 2026-12-23 | `claude/snapshots` | open |
| tct | 2026-12-23 | `claude/fork-tct` | open |
| academic | 2026-12-23 | `claude/fork-academic` | open |
| publishing | 2026-12-23 | `claude/fork-publishing`, and `claude/publishing` in the site repository | open |

## Rules

- A snapshot's file is named after its day and the way it covers: `2026-12-23-from-skill-injection-to-1.0-rc1.md`.
- It pins the commit of every repository it speaks about, so that "where we were" can be checked out.
- A fork's documents live in `forks/<name>/` on its branch, and come home by a merge.
- This page changes when the graph grows. The nodes do not.
