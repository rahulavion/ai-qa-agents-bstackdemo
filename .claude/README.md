# .claude layout

```
.claude/
├── settings.json            # makes browserstack-tester the default main agent; allowlists playwright-cli
└── agents/
    ├── browserstack-tester.md   MAIN: plans cases, orchestrates, builds report
    ├── web-tester.md            SUB : functional cases via playwright-cli
    ├── security-tester.md       SUB : exploratory security via playwright-cli
    ├── whitebox-tester.md       SUB : PR/code review (only when a PR is given)
    └── automation-engineer.md   SUB : Playwright Test script from observed results
└── skills/                  # preloaded into agents via `skills:` frontmatter
    ├── test-design-techniques        main
    ├── qa-severity-and-reporting     main
    ├── ecommerce-flow-testing        main, web
    ├── playwright-cli-execution      web, security
    ├── web-ui-quality-checks         web
    ├── owasp-top-10-web              security, whitebox
    ├── owasp-api-top-10              security
    ├── client-side-security          security
    ├── secure-code-review            whitebox
    └── playwright-test-authoring     automation
```

Run from the project root: `claude` (settings.json makes browserstack-tester the main agent), then just ask:
`Test https://bstackdemo.com: sign in, add two items, checkout` or `Test PR https://github.com/org/repo/pull/12`.
Or force it explicitly: `claude --agent browserstack-tester`.
Do not use an `@agent-` mention: that runs it as a sub-agent, which cannot spawn the other agents.
The main agent publishes the final report as an Artifact (no local scripts needed).
