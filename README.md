# Professional Testing

Give Professional Testing a requirement or API contract, the build under test and a target environment. Your assistant creates a test plan with stable case IDs, selects the cases for this run and records the results with links to logs, traces or screenshots. The skill works without AICG.

## Try it

> Use professional-testing to plan password reset tests. Run the highest-priority cases for valid and expired links in staging. Attach a trace to each result and list the cases left to run.

> 使用 professional-testing 为当前模块规划测试用例清单，生成最小 AI 执行包并按真实证据回写结果账本。

Start with the [test manifest](assets/test-cases-manifest.v2.json), select a [set of cases](assets/execution-packet.json) and check the [results](assets/result-ledger.json). An omitted case stays `NOT_RUN`. Replaying the same session with identical results leaves the totals unchanged. Reports separate automated checks, simulated walkthroughs and real-user findings.

## Install with npm

From the project root, use Bash or zsh to install the package and copy it from `node_modules` into the skill directory your client reads. This example uses `.agents/skills` and stops before copying if the skill folder already exists.

```sh
npm install --save-dev professional-testing &&
mkdir -p .agents/skills &&
mkdir .agents/skills/professional-testing &&
cp -R node_modules/professional-testing/. .agents/skills/professional-testing/ &&
grep -Fx 'name: professional-testing' .agents/skills/professional-testing/SKILL.md
```

The last command prints `name: professional-testing` when the entry file is in place. Open a new session in this project and check that your client lists `professional-testing` before trying a prompt.

## Install with Git instead

For personal use in Codex, clone the repository into your user skills directory.

```sh
git clone https://github.com/yumarea/professional-testing.git ~/.codex/skills/professional-testing
```

## What counts as evidence

You can plan browser, API, device and terminal checks in the same manifest. A successful build or lint check records only that result. A walkthrough needs its own evidence, and contacting real users requires explicit authorization.

The standalone [workflow](references/workflow.md) and [templates](assets/test-cases-manifest.v2.json) require no CLI. Inside an AICG-governed project, use the [optional AICG integration](references/aicg.md).
