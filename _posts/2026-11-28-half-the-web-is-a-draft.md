---
layout: post
title:  "Half the Web Is a Draft"
date:   2026-11-28 09:30:00 +0530
comments: True
categories: [Software, AI]
excerpt_separator: "<!--more-->"
---

I lost an entire evening last month chasing a configuration flag that does not exist.

I was wiring up a tool I hadn't touched in a year, hit a cryptic startup error, and searched for the message. Four different technical blogs gave me the exact same fix. They had the same structure, the same confident tone, and the same three-step advice — just lightly reworded, as if four people had paraphrased the same textbook. I pasted the setting in, restarted the service, and watched it fail with the exact same error. When I finally dug through the project's GitHub commits, I found out that flag had been renamed two major versions ago. None of the four articles had bothered to mention which version they were writing about.

Bad tutorials existed long before LLMs, of course. What has changed is the ratio between people writing down what actually happened on their machine and models remixing what used to be true. Roughly half of the new English articles published on the web earlier this year were primarily machine-generated. At the exact same time, the human layer underneath them — the engineer who hit a real bug, ran the command, and posted the fix in public — is drying up. Those two trends feed each other, and they are quietly breaking how we verify technical answers.

<!--more-->

### What the numbers actually look like

A May 2026 study by Graphite sampled 55,400 English articles from Common Crawl and found that 49.9% of posts published in Q1 2026 were primarily AI-generated. To keep the signal clean, they averaged three detectors and calibrated them against 15,700 pre-ChatGPT articles alongside 6,000 synthetic posts from GPT-5, Gemini 3.1 Pro, and Claude Opus 4.6, keeping false-positive and false-negative rates under 2%.

A separate study from researchers at UT Austin, the University of Kansas, and the University of Washington crawled 5.1 million pages across 71 snapshots between 2019 and August 2026. By August, nearly 25% of all sampled pages contained AI-generated text, up from essentially zero before 2022.

The reassuring detail in that second paper is *where* the synthetic text lives. It isn't spread evenly across the internet. It shows up far less on `.gov` and `.edu` domains, and clusters heavily on the fringes of the web graph — the low-authority content farms that few real sites link to. That matches Graphite's look at Google search results: while half of newly published articles are machine-written, only about 14% of top-ranked search results are, dropping to roughly 7% at the number-one spot.

Search ranking is still holding back most of the flood. The catch is that developer queries live in the long tail. When you search for a specific error string or an obscure library flag, you aren't landing on a heavily linked homepage — you are fishing right in the part of the web where synthetic paraphrases outnumber real experience.

### The real tax isn't reading, it's verifying

We are all using the tools — in the 2026 Stack Overflow Developer Survey, 66% of developers reported using AI coding assistants or agents. Yet only 6.6% said they trust AI output for important work decisions, and 48% trust it only when they can easily verify it themselves. Nearly four out of five developers said source attribution is critical when evaluating a technical answer.

Here is the stat from that survey that caught my eye: 16% of developers say they now visit Stack Overflow *more* often than before, specifically to double-check answers an AI gave them. The site is turning from the place where you ask a question into the place where you audit a machine's answer.

And that creates a nasty paradox, because almost nobody is asking questions in public anymore. Independent tallies of Stack Exchange data show the number of distinct users asking a question in an average month collapsed from 113,597 in 2016 to just 1,853 in 2026. First-time askers dropped from around 28,000 a month in 2022 to 634. Total questions and answers across the platform fell from 6.9 million in 2014 to 537,000 in 2025.

I can't even complain about that trend with a straight face, because I am part of the problem. Five years ago, when I hit an obscure Spring Boot or Docker quirk and figured it out, there was a decent chance I'd leave a note on a thread or write a quick post. Today, I debug it in a private terminal session with an agent. Once the fix works, I close the window and move on with my day. The solution never enters the public record for the next engineer — or the next model training run — to find.

### When the reference shelf goes stale

In 2024, Ilia Shumailov and colleagues published a paper in *Nature* on "model collapse" — showing what happens when successive generations of models are trained on synthetic output from earlier models. Early on, the models lose the tails of the distribution (the rare, specific edge cases); later, they converge on a flat, repetitive average. Their warning in the abstract was blunt: flooding the web with LLM output pollutes the training data for future models, making genuine human interaction data far more valuable.

I don't think frontier labs are going to let their flagship models degenerate into gibberish; they spend too much money filtering training corpora. Calling it total collapse misses the smaller, practical problem that already affects my workday.

Software moves fast. Libraries deprecate flags, defaults flip, and APIs break. If the public human record stops getting updated because we all solve our bugs in private chat windows, while the public web keeps filling up with machine-generated remixes of 2023 tutorials, then the reference shelf we use to verify AI answers decays right when we need it most.

Ironically, the one bright spot on Stack Overflow is that the trivial questions left first. A study in the *Journal of Systems and Software* noted that since ChatGPT arrived, the questions still being posted on Stack Overflow are longer, include more code, and tackle significantly harder problems. The shallow end emptied out; what remains is the gnarly edge-case debugging that an autocomplete loop couldn't solve on its own.

### What actually helps

I still reach for coding agents and search every day, because they handle 80% of routine plumbing in seconds. But when I'm debugging something unfamiliar, a few verification rules keep me from losing another evening to phantom flags:

- **No version number, no trust.** If an article or snippet doesn't state which version of the runtime, framework, or CLI it targets, I treat it as a rumor until I've checked the official release notes. That single habit would have saved me my wasted night.
- **Go straight to the repo before reading the blog.** A merged commit, a test case in the repository, a changelog entry, or a GitHub issue where a maintainer replied — those are artifacts that had to survive contact with real code. A content-farm tutorial can hallucinate a configuration block, but it cannot fake a passing test in the library's main branch.
- **Stop treating consensus as proof.** Ten years ago, if three different blog posts recommended the exact same config snippet, it probably worked. Today, four pages can agree simply because one wrong post got indexed first and three LLMs paraphrased it.
- **Reproduce it in a tiny scratch file first.** Before I wire a suggested fix into a real service, I take two minutes to test the claim in isolation. Turning an answer into an executable check immediately filters out 90% of confident nonsense.
- **Put the trail back into the public record.** This is the habit I'm trying hardest to rebuild. When a bug takes me more than an hour to untangle, the valuable artifact isn't just the final one-line fix — it's the exact version, the exact error message, and *why* the obvious answer failed.

I don't think the technical web is dead. The high-signal material is still out there, and search engines still do a reasonable job of floating it up when it exists. But the default texture of a search result has changed. What I trust now is a much smaller, sharper web: the diff, the issue thread, the official docs, and what I actually ran on my own machine.
