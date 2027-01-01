---
layout: post
title:  "Loop the Loop, Cut the Price"
date:   2027-01-02 05:05:00 +0530
comments: True
categories: [Software, Generative AI]
excerpt_separator: "<!--more-->"
---

On New Year's Eve, SpaceX Super Intelligence (the old xAI, now under the SpaceX umbrella) opened the beta of Grok 5, and the headline number wasn't a benchmark score. It was the price: $2 per million input tokens and $6 per million output, cut in half to $1 and $3 while the beta runs.

That's roughly a third of Claude Opus 5.6's output price and about a seventh of GPT-6.3 Astra's. The catch is sitting right next to it: fourth place on the independent intelligence index, a closed enterprise beta, and a safety model card that hasn't been published yet.

<!--more-->

### What's new

Grok 5 is a 1.8-trillion-parameter "looped" transformer, trained on 100 trillion tokens in 11 days on 220,000 Nvidia GPUs. SpaceXSI says it's the first model built on its new C++ training stack, with the median GB300 rack running at 86% of its rated power.

The looped part is the interesting bit. Instead of a giant mixture-of-experts that activates a slice of parameters once, a looped model runs its layers repeatedly for each token — trading parameter count for more computation per token. The announcement's own chart puts the older Grok 4.7 at 2.1 trillion parameters, so Grok 5 is smaller on paper yet scores higher. If you're confused about the naming, you're not alone: Elon Musk was calling this same 1.8T looped model "Grok 4.8" a week earlier, and SpaceXSI hasn't explained how the two names relate.

On paper, the model details look practical:

- Text and image input, text output.
- 576,000-token context window in the docs (Artificial Analysis lists 500k), covering input and output together.
- Output limit of 128,000 tokens by default, and that cap includes reasoning and tool calls — leave headroom.
- Reasoning effort: low, medium (default), high, or max.
- Tools: function calling, web search, X search, and code execution on the Responses API.

The demos are the usual flex: a playable San Francisco racing game, and a Manhattan scene with 45,000-plus buildings that SpaceXSI says used 29,000 agents in one session and produced 4.5 million lines of code. Entertaining, but marketing. The same goes for the pre-beta safety tests: some high-risk areas were evaluated by independent external evaluators, but the promised Grok 5 model card wasn't out when I checked.

### Benchmarks

Here's the manufacturer's comparison table, with top settings for each model. Only the Intelligence Index and AA-Briefcase numbers have been independently confirmed by Artificial Analysis; the TeslaBench and SpaceX guidance rows are in-house tests that nobody outside can reproduce.

| Benchmark | Grok 5 | Grok 4.7 | Claude Opus 5.6 | GPT-6.3 Astra | Gemini 4 Neon |
| --- | --- | --- | --- | --- | --- |
| AA Intelligence Index v5.1.1 | 60 | 34 | 65 | 61 | 59 |
| AA-Briefcase v1.1 (Elo) | 1822 | 1628 | 1756 | 1747 | 1691 |
| HLE-Diamond (reasoning) | 60.2% | 23.2% | 75.9% | 73.9% | 71.3% |
| Terminal-Bench 4.1 | 67.7% | 25.3% | 73.7% | 66.2% | 65.2% |
| CodeBench 4.1 | 67.5% | 48.6% | 63.9% | 67.7% | 65.4% |
| TeslaBench (in-house) | 85.3% | 68.9% | 82.7% | 82.0% | 81.0% |

Sources: SpaceXSI launch post (Dec 31, 2026); Artificial Analysis article (Dec 31, 2026).

Artificial Analysis' independent numbers tell a more nuanced story than the launch post. Grok 5 (max) scores 60, up sharply from Grok 4.7, but still behind Opus 5.6 (65) and GPT-6.3 Astra (61) and basically level with Gemini 4 Neon (59). It takes first place on AA-Briefcase, its agentic knowledge-work benchmark, at 1,822 Elo, and posts a 6% hallucination rate on AA-Omniscience — one of the lowest it has measured. It also lands in the 99th percentile for transparency on AA-PersonalityBench.

The weak spots are just as clear. On hard reasoning (HLE-Diamond) it trails Opus 5.6 by more than 15 points, and on DeepFinance it trails by 14.5. It's slow and chatty at max: 72 seconds to first answer token, 10.2 minutes per index task, and 73.6k output tokens per task against a median of 57k. On SpaceX's own rocket guidance test it jumped from 33.1% to 94.8%, which is exactly the kind of claim I'd want a third party to reproduce before I rely on it.

### Pricing

| Per million tokens (prompt under 256k) | Input | Cached input | Output |
| --- | --- | --- | --- |
| Grok 5 beta promo | $1.00 | $0.10 | $3.00 |
| Grok 5 list price | $2.00 | $0.20 | $6.00 |
| Claude Opus 5.6 | $4.00 | - | $20.00 |
| GPT-6.3 Astra | $8.00 | - | $40.00 |
| Gemini 4 Neon | $3.00 | - | $15.00 |

Sources: SpaceXSI API docs; rival prices from Artificial Analysis model pages via Neural Brew (checked Jan 1, 2027).

Two sharp edges hide under the simple number. First, once a request reaches 256,000 prompt tokens, every token in that request is billed at the higher tier: $4 input / $12 output at list, $2 / $6 in the beta. The announced 1M-token context comes after the beta at three times standard price. Second, Grok 5's cache discount is 90%, up from 75% on Grok 4.7.

Per-token price isn't the whole bill. Artificial Analysis puts Grok 5 at $6.97 per Intelligence Index task at max effort, versus $11.54 for Opus 5.6, $10.79 for Gemini 4 Neon and $9.33 for GPT-6.3 Astra. The better deal: Grok 5 at high effort scores the same 60 for $2.98 per task. SpaceXSI's own CodeBench 4.1 cost-per-task chart shows $4.27 for Grok 5 against $15.62 for Opus 5.6.

### Availability

Grok 5 is a closed beta. You apply at grok.com/grok-5-beta, and enterprise customers go through their account team. API access is limited to selected enterprise teams; if your team isn't approved, `grok-5-beta` simply won't appear on the models list. There are reports that $200/month Ultra subscribers already have chat access, but that isn't in the launch post or the docs.

When you do get access, it's the `grok-5-beta` model on the Responses API at `api.grok.com/v1`, with OpenAI-compatible client support plus xAI's own SDKs. Batch sampling isn't supported — requests with `n > 1` return a 400. There are no open weights, and no date for general availability.

### What it means

I build agents and RAG systems in a bank, so the first thing I look at with any launch is what it does to my token bill and to my routing table. On that test, Grok 5 is not "the new king." It's a pricing move with a specific shape: equal to the frontier on agentic knowledge work and coding economics, clearly behind on hard graduate-level reasoning, and cheap enough to matter.

For long agent loops — codebase chores, document workflows, tool-heavy runs — $1/$3 during the beta and $2/$6 after is hard to ignore next to $4/$20 and $8/$40. Route the expensive reasoning to Opus 5.6 or Astra, and try Grok 5 on the high-volume agentic work. That's the same tiering story as any model-routing setup.

What stops me from rebuilding anything around it today: it's a restricted beta, there's no safety model card yet, most of the impressive benchmarks are in-house and unreproducible, and the 256k long-context cliff can double a bill without warning. There's also Musk's comment that the model "will continue to improve rapidly almost every day" — which is nice, and also means the thing you benchmarked today isn't the thing you're serving tomorrow.

If I had a candidate agent pipeline that spends most of its money on long coding tasks, I'd apply for the beta and run our own eval suite against it. I wouldn't move production routing until the model card, the final pricing terms, and a few independent checks land. Cheap tokens are a good reason to experiment, not a good reason to skip the eval gate.
