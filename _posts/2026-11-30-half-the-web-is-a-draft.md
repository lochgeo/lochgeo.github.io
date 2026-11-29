---
layout: post
title:  "Half the Web Is a Draft"
date:   2026-11-30 05:05:00 +0530
comments: True
categories: [Software, AI]
excerpt_separator: "<!--more-->"
---

I lost an evening last month to a setting that does not exist.

I was wiring up something in a stack I hadn't touched in a year, hit a snag, searched, and found the same paragraph on four different pages. Same structure, same confident tone, same advice. Slightly different wording each time, as if someone had paraphrased it. I tried it. It didn't work. The flag had been renamed two versions back, and none of the four pages mentioned a version number anywhere.

Bad blog posts existed long before any of this. What changed is the ratio, and the ratio is the thing that makes searching useful at all. Roughly half of the new English articles published in the first quarter of this year were primarily written by a machine. The layer underneath them — the person who actually ran the command and wrote down what happened — is getting thinner at the same time. Those two facts are connected, and the connection is the part I keep thinking about.

<!--more-->

### The numbers stopped being subtle

Graphite's May 2026 study sampled 55,400 English-language articles from Common Crawl and put 49.9% of Q1 2026 publications in the "primarily AI-generated" bucket. They averaged three detectors and tested them against 15,700 pre-ChatGPT articles plus 6,000 articles generated with GPT-5, Gemini 3.1 Pro and Claude Opus 4.6, with average false-positive and false-negative rates below 2%.

Separately, a paper from researchers at UT Austin, Kansas and the University of Washington crawled 5.1 million pages across 71 snapshots from 2019 to August 2026. They put the share of pages containing AI-generated text at nearly 25% by August, up from near zero before 2022.

The detail in that second paper is the one I found useful. AI-written text is not spread evenly. It shows up less on .gov and .edu, and most in the parts of the web graph that are least central — the pages nobody links to. The most central pages were the least likely to contain it.

Which lines up with what search actually shows. Graphite's earlier look at Google results found 14% of ranked articles were AI-generated, and about 7% at position one. Half of what gets published is machine-written. Much less of what floats to the top is. Ranking is still doing some filtering.

### So what actually costs me

Not reading. Verifying.

The 2026 Stack Overflow survey found 48% of developers trust AI output only when they can easily verify it, and just 6.6% trust it for important work decisions. Nearly 79% said source attribution matters when they're evaluating a technical answer. These aren't people refusing the tools — 66% use coding assistants or agents.

The number that stayed with me was smaller: 16% now say they visit Stack Overflow *more* than before, specifically to check an AI-supplied answer. The site is quietly turning from a place you ask into a place you confirm.

And that's the awkward part, because the asking has collapsed. Independent counts of Stack Exchange data put the number of distinct people asking a question in an average month at 113,597 in 2016 and 1,853 in 2026, with first-time askers falling from about 28,000 a month in 2022 to 634. Questions and answers across the site fell from 6.9 million in 2014 to 537,000 in 2025.

The people who used to write the answers down now get them in a private chat window that nobody else can find or correct. I'm one of them. I ask an agent first most days.

### The loop closes on itself

There's a paper I keep coming back to for this. Shumailov and colleagues, in Nature in 2024, showed that training generations of models on their own output degrades them — early collapse loses the tails of the distribution, late collapse converges on something with far less variance. The line in the abstract that does the work here: using LLMs at scale to publish content "will pollute the collection of data to train their successors", and "data about human interactions with LLMs will be increasingly valuable".

I don't think we're heading for gibberish models. The labs are careful about data. But the observation holds at a smaller scale, the one I actually live in. If the human-written record thins while the machine-written record thickens, then the thing I check against gets worse exactly as the thing I need to check gets more plentiful.

The irony is that the easy questions left Stack Overflow first. A November 2026 paper in the Journal of Systems and Software found ChatGPT raised the length, code content and difficulty of the questions that remained. What's left on the site is the hard stuff, which is also the stuff most worth having.

### What I actually changed

Small things, but they've held up.

**Version-pin the source, not just the answer.** If a page doesn't tell me which release it's describing, I treat it as unverified until I've checked the changelog. That one rule would have saved me the evening.

**Read the repo before the blog.** A commit, an issue thread with a maintainer replying, a changelog entry — these are places where someone's claim had to survive contact with the code. A tutorial that was never executed cannot fake a merged pull request.

**Reproduce it in ten lines.** When I find a fix, I put it in a scratch file and run it before I trust it. Two minutes, and it converts an opinion into evidence. Most of the bad advice I've hit fails at this step immediately.

**Write down what I actually ran.** This is the one I've been worst at. When something finally works, the useful artifact isn't the conclusion, it's the trail: the version, the flag, the error, the thing that fixed it. That's the layer that's disappearing, and it only comes back if people like me put it back.

### Where this lands

I don't think the web is ruined. The good material is still there, and it still ranks well. But it's no longer the default texture of a search result, and I've had to stop treating "several pages agree" as a signal. Four pages can agree because one page was written first and three models paraphrased it.

What I trust now is narrower and more specific: the changelog, the issue thread, the diff, the thing I ran myself. It's a smaller web. It's also the only part of it that has ever actually been true.
