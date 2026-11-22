# AI Coding Workspace: production readiness checklist

Last reviewed: 2026-11-22. Scope: the optional workspace in `linux/workspace/` and `linux/workspace-ui/`, run by one owner behind Cloudflare Access on the Linux host. This file is the checklist; [TASK](../TASK.md) owns status and evidence (WT-013 to WT-025). Status values match TASK.

## Owner decisions that shape the scope (2026-11-22)

| Decision | Consequence |
| --- | --- |
| Audience: the owner only | No per-user isolation, quotas or audit trail beyond logs. Access stays the outer boundary; add an owner check on every workspace route (WT-013). |
| No cost or budget caps | **Accepted risk.** Keep the session-count limit and idle reaping; show per-turn cost when the CLI reports it. No `--max-budget-usd`. |
| Codex must have full access | **Accepted risk.** `codex exec` has no approval events, so Codex write modes run without per-command prompts. Provide an Access selector (read-only, workspace write, full access) controlled by a server allowlist (WT-014). |
| Monitoring: logs and a health page only | No outbound alerts. Provide a health endpoint and structured, secret-free logs (WT-015). |

## Lessons from the 2026-11-22 incident

Running four code-generation workers in parallel on the build machine, while unrelated crash-looping `pm2` applications were already consuming CPU, drove the load average above 20; the machine then restarted, the Linux VM stopped, and temporary work that had not been committed was lost. Rules for the next phase: one worker at a time, commit before starting the next, keep work out of temporary directories, and check machine load before launching anything heavy.

## Checklist

| # | Area | Item | Task | Status |
| --- | --- | --- | --- | --- |
| 1 | Security | Owner authority verified on workspace chat, history and stream routes (fail closed) | WT-013 | Open |
| 2 | Security | Codex access modes with explicit server allowlist; full access only when configured | WT-014 | Open |
| 3 | Security | Secrets hygiene: logs, env sanitisation, config and MCP file modes checked at start-up; dependency audit | WT-024 | Open |
| 4 | Reliability | Health endpoint with session, terminal, history and error counters, no secrets | WT-015 | Open |
| 5 | Reliability | Graceful shutdown: stop agent processes cleanly, keep history, documented effect on terminals | WT-016 | Open |
| 6 | Quality | CI runs workspace tests and the UI build on every push | WT-017 | Open |
| 7 | Quality | Automated browser end-to-end test including a slow or buffering proxy for the event stream | WT-018 | Open |
| 8 | Quality | Baseline failing test files triaged on the Linux host | WT-019 | Open |
| 9 | UX | Terminal panel: slim collapsed rail, usable open width, Wider toggle | WT-020 | In progress (implemented, not browser-measured) |
| 10 | Operations | Scripted release build, switch, verify and rollback; backup of config, history and unit files | WT-021 | Open |
| 11 | UX | Accessibility and cross-browser checks (headless engines) and owner device checks | WT-022 | Open |
| 12 | MCP | Claude `kb-mcp` OAuth on the host (owner action); `gcloud` privilege note | WT-023 | Blocked (owner) |
| 13 | Docs | Runbook, usage guide, spec and TASK kept consistent with verified behaviour | WT-024 | Open |
| 14 | Risk | Cost cap declined; per-turn cost shown | WT-025 | Accepted risk |

## Not covered (explicit)

Multi-user use, public exposure, rate limiting, per-user billing, penetration testing, load testing beyond the 8-session cap, and physical-device input are out of scope until the audience changes.
