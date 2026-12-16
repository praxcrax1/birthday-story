# Agent integration and discovery

Verified against the linked product documentation on 2026-12-16. The thin workspace adapter is `../AGENTS.md`; canonical knowledge remains in `./`. This setup did not run a fresh agent session for any product. `AGENTS.md.txt` is an empty pre-existing file, not the adapter.

## Editor file access

Open the **common parent folder** containing `app/`, `context/`, and `AGENTS.md` as the editor's project or workspace. This makes the context files visible alongside the application without placing them inside `app/`. For VS Code and editors that support its workspace format, open `../Storyboard.code-workspace`; its single relative `.` root resolves to that common parent. [VS Code workspace documentation](https://code.visualstudio.com/docs/editing/workspaces/workspaces). A file-access route does not by itself prove that an AI assistant loaded the instructions.

| Editor or family | Access procedure | Verification status |
| --- | --- | --- |
| VS Code | Open `../Storyboard.code-workspace` or open the common parent folder. `context/INDEX.md` should appear in Explorer. [Workspace files](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces) | CONFIGURED; workspace JSON and paths checked, no GUI probe |
| Cursor | Open the common parent folder. The VS Code workspace file may also work, but that launch mode has not been checked here. | CONFIGURED for folder access; no GUI probe |
| JetBrains IDEs | Open the common parent as the project. If using an existing `app/` project, add the sibling `context/` as a content root instead. [Content roots](https://www.jetbrains.com/help/idea/content-roots.html) | MANUAL; no GUI probe |
| Zed | Open the common parent as the project. [Projects](https://zed.dev/docs/windows-and-projects) | MANUAL; no GUI probe |
| Other IDEs | Open the common parent if folder projects are supported; otherwise add both sibling directories to the project or open `context/INDEX.md` directly. | MANUAL; product-specific access unassessed |

If an IDE, remote container, or cloud agent can see only `app/`, add the common parent or `context/` to its accessible files. A prompt or adapter cannot grant filesystem access. Check any workspace trust or file-permission prompt before using the agent.

## Agent instruction discovery

| Product | Launch and discovery | Status | Limit |
| --- | --- | --- | --- |
| Codex | Open or start at the common workspace root so its `AGENTS.md` is in the working directory; then read `context/INDEX.md`. [Codex instructions](https://developers.openai.com/codex/guides/agents-md) | CONFIGURED | With no Git root, Codex documents checking only the current directory. A direct `app/` launch may miss the parent adapter. |
| Cursor | Open the common workspace root and check that `AGENTS.md` appears among loaded rules; then read `context/INDEX.md`. [Cursor rules](https://cursor.com/docs/rules) | CONFIGURED | Direct `app/` or remote launches have not been verified. The common root must be accessible. |
| Antigravity | Open the common workspace root as the project/workspace, or start CLI there; check loaded rules and read `context/INDEX.md`. [Rules](https://antigravity.google/docs/rules/), [discovery](https://antigravity.google/docs/customization-discovery/) | CONFIGURED | Without a repository, discovery checks the workspace folder only. Direct `app/` launch may miss the parent adapter. App/IDE/CLI have not been probed here. |
| VS Code Copilot | Open the common parent in VS Code; its Copilot harness supports root `AGENTS.md`. Confirm inclusion in a new chat, then read `context/INDEX.md`. [VS Code custom instructions](https://code.visualstudio.com/docs/agent-customization/custom-instructions) | CONFIGURED | No fresh chat was probed; other harnesses and inline completion can behave differently. |
| Other coding agents, including Claude Code, Gemini CLI, Windsurf, Cline, Roo Code, Aider, Continue, OpenCode, Amazon Q, Junie, and Zed | Supply the [manual bootstrap](BOOTSTRAP.md) and grant access to the common workspace or both sibling folders. | MANUAL | No product-specific instruction mechanism was assessed or tested. |

## Operating procedure

For the configured products, launch at the common parent of `app/` and `context/`, start a new session after adding the adapter, and confirm which guidance file was actually loaded. Check that the agent can open the index and select a route. A file's existence or a Markdown link does not prove automatic loading. A direct `app/` launch should use the manual bootstrap and explicit sibling access until tested. Workspace trust, file permissions, and remote attachment can limit access.

For another agent, verify its current official guidance mechanism, placement, scope, precedence, parent and nested repository behavior, sibling access, launch modes, and reload needs. Add a thin external adapter only if supported. Test discovery in a fresh session before changing its status to `TESTED`; otherwise use `CONFIGURED`, `MANUAL`, or `BLOCKED` accurately. Update this registry without duplicating substantive knowledge.
