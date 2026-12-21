# docs.fuz.dev

<img src="static/logo.svg" alt="a wide-eyed cyan owl with tufted ears and a scalloped chest" align="right" width="192" height="192">

> experimental AI-generated docs and
> [skills](https://agentskills.io/) for [Fuz](https://fuz.dev/),
> a zippy stack for human agency

[docs.fuz.dev](https://docs.fuz.dev/)

This repo is the source of two agent skills and of the site that renders
them. The site also has:

- [coherence](https://docs.fuz.dev/coherence) and
  [values](https://docs.fuz.dev/values): checkable claims about how the stack
  is built
- [verify](https://docs.fuz.dev/verify): what a reader can check of what the
  stack publishes, without taking the publisher's word
- [projects](https://docs.fuz.dev/projects): a page per project, computed
  from those claims and from what each repo's own files declare
- a [glossary](https://docs.fuz.dev/glossary) and
  [browser tools](https://docs.fuz.dev/tools)

It is written by agents and inconsistently reviewed; where it and the code
disagree, the code is right.

For what the stack is, see [fuz.dev/stack](https://www.fuz.dev/stack)
and the [intro post](https://www.fuz.dev/blog/1-fuz-is-a-free-software-stack-for-human-agency).

## Skills

The skills are in [./skills](./skills), in the
[Agent Skills](https://agentskills.io/) format, and browsable at
[docs.fuz.dev/skills](https://docs.fuz.dev/skills).

### fuz-stack

The [fuz-stack skill](./skills/fuz-stack/SKILL.md) has coding conventions and
patterns for `@fuzdev` TypeScript, Svelte 5, and Rust projects: naming, file
organization, testing, styling, schemas, dependency injection, TSDoc, code
generation, and the Rust workspaces' conventions, with a reference document
per topic.

### grimoire

The [grimoire skill](./skills/grimoire/SKILL.md) describes a pattern for a
personal meta-repo of mostly Markdown that coordinates work across sibling
repositories: lore (per-repo planning context), quests (tracked goals, in one
repo or many), and arcs (a quest's open job, run across many sessions), with
reference documents for the method of running an arc and for the tooling a
grimoire grows.

### Installation

**Claude.ai:**

1. Download or clone this repo
2. Go to [claude.ai/customize/skills](https://claude.ai/customize/skills)
3. Upload the `skills/fuz-stack/` or `skills/grimoire/` folder

**Claude Code:**

Copy a skill folder into `~/.claude/skills/`, so that
`~/.claude/skills/fuz-stack/SKILL.md` exists.

**Any agent:**

Point it at a skill's `SKILL.md`:

- [github.com/fuzdev/docs.fuz.dev/blob/main/skills/fuz-stack/SKILL.md](https://github.com/fuzdev/docs.fuz.dev/blob/main/skills/fuz-stack/SKILL.md)
- [github.com/fuzdev/docs.fuz.dev/blob/main/skills/grimoire/SKILL.md](https://github.com/fuzdev/docs.fuz.dev/blob/main/skills/grimoire/SKILL.md)

## Contributing

[fuz.dev/contributing](https://www.fuz.dev/contributing)

## License

[0BSD](LICENSE)
