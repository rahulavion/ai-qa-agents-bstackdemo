# AI QA agents for bstackdemo.com

A small multi-agent test team built from [Claude Code](https://claude.com/claude-code) agent files. Give the main agent a user flow in plain English, a PR, or both. It plans test cases, hands them to specialist sub-agents, and publishes an HTML report as an artifact.

| Agent | Role |
|---|---|
| `browserstack-tester` (main) | Plans test cases, orchestrates the others, publishes the report |
| `web-tester` | Runs functional cases in a real browser with `playwright-cli` |
| `security-tester` | Non-destructive exploratory security testing with `playwright-cli` |
| `whitebox-tester` | Reviews a PR diff for code-level risks (only when a PR is given) |
| `automation-engineer` | Generates a Playwright Test script from what the web tester observed |

Agent definitions live in [`.claude/agents/`](.claude/agents). `.claude/settings.json` makes `browserstack-tester` the default main agent.

## Use

Requires Claude Code and [`playwright-cli`](https://www.npmjs.com/package/@playwright/cli) on your PATH.

```bash
claude   # in this folder; browserstack-tester is the main agent
> Test https://bstackdemo.com/ likes and dislike flow
> Test PR https://github.com/org/repo/pull/12
```

Run it as the main agent (`claude` or `claude --agent browserstack-tester`). Sub-agents cannot spawn other sub-agents, so an `@agent-` mention would stop it delegating.

Only point it at sites you own or public demo sites you may test.

## Sample run

[`runs/20261129T141723Z/`](runs/20261129T141723Z) holds a real run on the likes/dislike flow: `report.html`, `report.json` and the generated `bstack.spec.ts`. The generated spec was not executed, so its selectors are unverified.

Findings from that run: 5 of 8 cases passed; likes live only in in-memory state and are lost on reload and re-login; login is client-side only; standard security headers are missing.
