# Agent skill

The Lpdf agent skill teaches an AI coding agent, such as Claude Code, Codex, Cursor or GitHub Copilot, to write Lpdf documents. The agent writes the XML, renders it, looks at the PDF and fixes what it finds, then renders the document from your app.

<video controls muted playsinline preload="none" width="800" height="500" poster="/docs/media/agent-skill-session.jpg" src="/docs/media/agent-skill-session.webm"></video>

A Claude Code session on Sonnet with the skill, replayed from its transcript with the waits cut and the tools' output shortened. The agent recreates an invoice from a PDF made with another tool, compares its render with the original and fixes what it can, then adds a route that renders the invoice from the app's data. The session took under two minutes.

## What it does

Ask the agent for a document in your own words:

- **Recreate a document you have.** "Recreate our invoice in Lpdf", with the PDF or a screenshot attached. The agent reads it and writes the XML.
- **Move a template.** "Move our Razor invoice template to Lpdf." The agent reads the HTML and its CSS, and writes the XML with `data-*` attributes where the template had its placeholders.
- **Add a PDF to your app.** "Add a PDF export of the order page, with the data from `Order`." The agent writes the XML, and the render call in your app's language, filled from your model.

The skill is a folder in the [Agent Skills](https://agentskills.io) format, which Claude Code, Codex, Cursor, GitHub Copilot and other agents read. An agent loads it when a task is about a PDF with Lpdf, as the skill's description says. It holds the format in short, the rules the engine checks, a reference for each element, and whole example documents.

## Install

With the GitHub CLI, which asks which agent the skill is for; `--agent claude-code` answers it for Claude Code:

```bash
gh skill install lpdfio/lpdf-skills lpdf
```

Or with the `skills` command, which puts the skill where each agent looks:

```bash
npx skills add lpdfio/lpdf-skills --skill lpdf
```

Or copy the [lpdf folder](https://github.com/lpdfio/lpdf-skills/tree/main/skills/lpdf) of `lpdfio/lpdf-skills` into your agent's skills folder, such as `.claude/skills/` in your project for Claude Code.

Each installs into your project, so the skill goes with its repository. `gh skill install --scope user` and `npx skills add -g` install it for all your projects.

**In VS Code**, the [Lpdf extension](?p=vscode) brings the skill to GitHub Copilot in VS Code 1.109 or later, with nothing to install.

## The loop

What the skill has the agent do each time:

1. Write or change the XML. For a template, a JSON file of sample data beside it, shaped like your model.
2. Render it with the [lpdf command](?p=install#command-line): `npx @lpdfio/lpdf convert --input invoice.xml --data invoice.json --output invoice.pdf`. An error names the element, its line and column, and what fits there, and the agent fixes it and renders again.
3. Look at every page of the PDF and check it against what you asked: text that runs over or is cut, labels shortened, page breaks, alignment, anything missing.
4. Tell you what changed. Open the PDF, or watch the XML in the [VS Code extension](?p=vscode)'s live preview.
5. Render the document from your app with the SDK of its language. Asked for code in place of the XML, the agent writes it with `lpdf codegen`.

The command needs Node.js 20 or later, whatever language your app is in. Without Node.js, the agent writes a short script with your SDK to render the XML.

## Update

The skill in `lpdfio/lpdf-skills` is the one of the latest Lpdf release. To update an installed copy:

```bash
gh skill update lpdf
```

```bash
npx skills update lpdf
```
