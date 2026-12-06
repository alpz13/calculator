DECISION: REJECT
RISK: low
SURFACES: none
RESCOPED: no

## Summary
- Issue asks for a standalone calculator application (add/subtract, integer input, UI, results display).
- This repo (`ai-dev-studio-v2`) contains only the factory orchestration system itself: bash state-machine scripts (`factory/bin/*`), agent prompt definitions (`.claude/agents/*.md`), and config/docs. There is no application codebase, UI, or product that a calculator feature would extend.
- Building a calculator app here means creating an entirely new, unrelated product from scratch, with no existing structure, language, or framework to anchor it, which is outside what this factory's own repo is for.
- Nothing in `CLAUDE.md`, `README.md`, or the repo layout indicates this project hosts arbitrary standalone applications; it is a tool for turning GitHub issues into PRs against its own codebase.

## Why
Checked `README.md` and `CLAUDE.md`: both describe the repo as the software factory itself (state machine scripts, agent definitions, config), not a host for product apps. A repo-wide glob confirms there is no `src/`, app folder, or any existing calculator/UI code to build on. A calculator app is unrelated to this codebase's purpose and would require inventing a new, disconnected mini-project rather than a scoped change to the factory.

## Questions
(REJECT — no questions; if a calculator app is genuinely wanted, please open the issue against (or create) a repository intended to host that application, not the factory tooling repo.)
