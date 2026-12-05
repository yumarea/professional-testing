# Professional Testing

Plan structured, evidence-bound verification with stable Case IDs, shared context, minimal AI execution packets, idempotent session ledgers, and clear separation between automated, simulated-human, and real-user evidence. Works standalone; AICG is optional.

## Quick start

Install the Skill for your client, then ask your assistant:

> Use professional-testing to create a schema-v2 test manifest for the account flow, select a minimal P0 execution packet, and record evidence-bound results.

> 使用 professional-testing 为当前模块规划测试用例清单，生成最小 AI 执行包并按真实证据回写结果账本。

## Install

Clone into a client Skill root:

```sh
git clone https://github.com/yumarea/professional-testing.git ~/.codex/skills/professional-testing
```

Or install via npm and copy into `.agents/skills/professional-testing`:

```sh
npm install --save-dev professional-testing
mkdir -p .agents/skills
cp -R node_modules/professional-testing .agents/skills/professional-testing
```

## When it runs

- Formal QA planning, acceptance verification, or browser/API/device/terminal/mixed test execution.
- Never treats compile/lint checks as simulated-human testing, and never contacts real users without explicit customer authorization.

The standalone [workflow](references/workflow.md) and [templates](assets/test-cases-manifest.v2.json) require no CLI. Inside an AICG-governed project, use the [optional AICG integration](references/aicg.md).
