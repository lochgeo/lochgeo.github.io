---
layout: post
title:  "Skills, Not Novels"
date:   2026-12-09 05:10:00 +0530
comments: True
categories: [Software, Generative AI]
excerpt_separator: "<!--more-->"
---

Somewhere past six hundred lines, my `CLAUDE.md` stopped being instructions and became a novel. Not a bad novel, exactly — a long one, with subplots, including a deployment runbook I'd written in March and forgotten about by May. I was the only one who had read the whole thing. I'm not sure the model had.

I kept making the same move every time the agent got something wrong: open the file, add a paragraph, save. A section on test naming, a section on migration ordering, a section on how our DBA likes to be asked. After two years I had a document that deserved a table of contents and an editor, and the agent was still doing the wrong thing on line 480.

The fix wasn't a better prompt. It was a different unit of packaging. Small procedures, each in its own folder, loaded only when the task calls for them. The instruction file was a document. What I actually needed was a library.

<!--more-->

### The novel has a cost problem

An always-loaded instruction file gets paid for on every single turn. That's the whole design. If it's in the context, it's in the bill, the latency, and the competition for the model's attention.

There's no retrieval in it either. Everything in the file is equally present, which means nothing in it is emphasised. The line that says "never touch the shared schema without the migration gate" sits at the same weight as my note preferring `isort` over manual import sorting. The model has no reason to prioritise one, so it doesn't.

And then there's the human problem, which is the bigger one. Nobody reviews a diff touching line 470 of a document everything depends on. It's the same reason the 900-line `utils.py` never gets refactored: too much to hold in your head, so you skim, so you approve. I've approved my own instruction file without reading it.

### A skill is a folder with a manifest

The format spreading right now fits in one sentence: a skill is a folder containing a `SKILL.md` file, plus whatever scripts and reference material it needs. The `SKILL.md` opens with a couple of lines of metadata — at minimum a name and a description — and then the actual instructions.

The loading behaviour is what matters, and it's called progressive disclosure. At startup the agent reads only each skill's name and description, just enough to know when one might be relevant. When a task matches, it reads the full `SKILL.md`. Then it follows the instructions, running bundled code or pulling in referenced files as needed.

That flips the economics. Reference material costs almost nothing until you need it. But once a skill loads, its content stays in context across turns, so every line becomes a recurring token cost. Long skills are cheap to keep and expensive to use.

That has a consequence I keep coming back to. The most important line in a skill isn't in the instructions at all — it's the description. That's the routing key. If it doesn't say clearly when to use the skill, the skill never fires, or fires on the wrong task, and careful writing in the body can't save it. In Claude Code, the description and `when_to_use` are truncated at 1,536 characters in the listing, so the routing key even has a budget. Writing it is closer to writing an index entry than prose.

### The numbers behind the switch

Skills shipped in October 2025 as a Claude Code feature. Within weeks, developers had published thousands of them and written loaders for Codex, Cursor and OpenCode. The format went out as an open standard in December 2025. Anthropic's own count by October 2026: a million skills published, nearly 280 million installed, more than 70 agent platforms integrating the format, including ChatGPT, Cursor, GitHub Copilot and VS Code.

That October, Anthropic donated the standard — name, logo, GitHub organisation, the `agentskills.io` domain — to the Agentic AI Foundation under the Linux Foundation, the same outfit it set up with Block and OpenAI, which already held MCP. The proposed roadmap is boring in the best way: versioned releases, a formal proposal process, and security guidance for people who write and install skills.

I think the format won for the same reason the Dockerfile won. It's a folder and a text file. It lives in git, diffs like anything else, and hands over to a different tool next year.

### Now the hard part is curation

Thirty skills instead of one file, and you inherit every problem a filesystem has. Names collide. Descriptions overlap, so two skills both plausibly answer "how do I ship this" and the agent picks the one installed first. The old prompt conflict was one document contradicting itself. The new one is a shelf of documents contradicting each other, and you have to be the librarian.

The tooling is starting to admit this. Claude Code's `/doctor` checks unused skills and MCP servers against their context cost, and offers to move always-loaded `CLAUDE.md` guidance into things that load on demand. There's a `prompt-audit` that flags instructions written for older models. That last one is the tell: our prompts now have a maintenance lifecycle, aged like a dependency instead of written like an email.

There's a security story nobody wants to own yet. A skill folder can carry scripts. A skill you install from a random repository is executable instruction from a stranger, running inside the thing that reads your code. The foundation's own roadmap puts security guidance in the future tense, which is honest but not comforting. I read a third-party skill before installing it now, the same way I read a package's `postinstall` script. That habit doesn't scale, and I don't have a better one yet.

### What I'd try

- One procedure per skill. If a section of the big file answers "how do I do X", it isn't a fact; it's a procedure.
- Write the description as a routing key, not a summary. Lead with the trigger phrase the way a user would actually ask for it.
- Keep the body short. It's free until activation and then it's rent, every turn.
- Test the routing, not just the output. Ask a realistic question and watch which skill opens. Wrong one? Fix descriptions before bodies.
- Read third-party skills before installing, especially the scripts. Treat them like any other dependency, because that's what they are.

I still keep a `CLAUDE.md`. It's short now — the stack, the paths, the three things that are always true and always irrelevant to ninety percent of tasks. Everything procedural moved out into folders with their own names. The instructions that run this blog are 355 lines of process in one `AGENTS.md`, and honestly that file is the next thing I'd break up.

The prompt got shorter and the shelf got longer. For the first time the instructions are actually reviewable — one file at a time, in a diff, with a name that says what it's for. That feels less like a downgrade and more like the point where this stopped being typing and became engineering.
