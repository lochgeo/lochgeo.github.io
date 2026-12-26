---
layout: post
title:  "Skydive Steals the Cursor"
date:   2026-12-16 05:15:00 +0530
comments: True
categories: [Software, Generative AI]
excerpt_separator: "<!--more-->"
---

On Monday, OpenAI shipped something that isn't a new model and still feels bigger than most model launches this year. It's called Skydive: a panel inside the ChatGPT Mac desktop app where you say what you want done on your computer, and the agent clicks, types and navigates through your apps while you watch. It's powered by the GPT-6 family - the company's own benchmarking notes point to GPT-6.1 Terra - but the interesting part isn't the model. It's the feedback loop around it.

The pitch is speed. OpenAI claims Skydive is over 10x faster than ChatGPT's existing computer-use feature, and reports its response time as 17x faster on the Default tier and 26x faster on the Fastest tier. On OSWorld 2.1, a benchmark of desktop software tasks, it says tasks take about 2 minutes instead of 11. That's the difference between an agent you supervise in the background and an agent that sits beside you while you work. My verdict up front: this is the first computer-use release that reads like an interaction design story, not a benchmark chart, and the safety design is the part I'll be watching most closely from inside a regulated shop.

<!--more-->

### What's new

Skydive is a new interface, not a new foundation model. You open it from the ChatGPT desktop app on macOS with a keyboard shortcut or a new sidebar icon, then speak or type what you want. From OpenAI's announcement:

- **Live, continuous perception** - instead of the old loop of take a screenshot, send it to the model, act, take another screenshot, Skydive streams a live video feed of the entire desktop to the model, including while actions are running.
- **Voice straight into the model** - when you talk, your voice goes in as a stream of audio tokens. You can switch between text and voice in the same session.
- **Overlay communication** - Skydive can draw simple visuals, annotate apps, and circle where to click on your screen. The example OpenAI uses is asking it to teach you layer masks in a photo editor and having it circle the control.
- **Eager starts** - it often begins the first step of a task while you're still describing the full request.
- **Mouse-speed controls** - you can slow the cursor down to follow what it's doing, or speed it up.
- **Stop and take over** - an on-screen stop button, pressing Escape twice, or moving your mouse returns control to you. OpenAI says user inputs always take priority over agent inputs.

The engineering story underneath is a rebuild of the whole stack: OpenAI says it optimised its inference pipeline to stream real-time audio and images, and rebuilt the bridge between model and desktop for speed and real-time control. That's less glamorous than a parameter count, and it's where the speed came from.

### Benchmarks

OpenAI's own numbers, from the launch post. There are no third-party benchmark results yet, and the company didn't publish raw success rates - only relative speed and a statement that accuracy was similar to the existing computer-use feature.

| Measure | Skydive | Existing ChatGPT computer use (GPT-6.1 Terra, Fast) |
|---|---|---|
| Action response time, Default tier | 17x faster | baseline |
| Action response time, Fastest tier | 26x faster | baseline |
| OSWorld 2.1 time per task | ~2 minutes | ~11 minutes (over 5x slower) |
| OSWorld 2.1 accuracy | similar | similar |
| Median human time per OSWorld 2.1 task (for context) | - | 1.6 hours |

Sources: OpenAI, "Meet Skydive" (Dec 14, 2026); OSWorld 2.1 link from the same post.

The vendor framing matters here. "Similar accuracy, over 5x faster" is a speed claim, not a capability jump, and the model doing the work is one we already have. Still, 2 minutes against a benchmark whose human median is 1.6 hours is the kind of number that changes what people are willing to hand over. Early hands-on coverage has been enthusiastic and cautious in the same breath: ZDNET's headline called it "fast, dangerously eager, and expensive."

### Pricing

OpenAI hasn't announced a separate Skydive subscription or API price. Skydive draws from your existing ChatGPT and Codex usage limits while it's acting or listening. The published numbers are how long your allowance lasts if you spend all of it on Skydive:

| Plan | Skydive usage |
|---|---|
| Pro 100 | 5 hours/week |
| Pro 200 | 10 hours/week |
| Pro 500 (Default speed) | 25 hours/week |
| Pro 500 (Fastest speed) | 2.7 hours/week |
| Business Premium | 5 hours/week |

Source: OpenAI, "Meet Skydive" (Dec 14, 2026).

Two things to notice. First, Fastest mode burns roughly nine times the allowance of Default for a speed bump from 17x to 26x. Second, because Skydive shares limits with ChatGPT and Codex, heavy agent users are now budgeting one pot across chat, code and desktop automation. That's a pricing decision disguised as a usage note.

### Availability

- **Now:** ChatGPT desktop app for macOS, for all Pro users outside the European Economic Area, UK and Switzerland, plus all Business Premium users globally.
- **Not yet:** Pro users in the EEA, UK and Switzerland; Windows users; anyone on a free or lower-tier plan. OpenAI says the first two are coming, without dates.
- **Requirements:** update the ChatGPT Mac desktop app to the latest version.
- **Data handling:** OpenAI says images, video and audio from the Skydive app are never stored or retained. It may keep a transcript of what you asked, a text summary of what was on screen, and a record of actions if a safety check flags a concern.

That availability list is the quiet constraint. Plenty of developers - me included, on a Windows laptop - can't try it at all, and a lot of regulated workplaces with Mac fleets will be outside the first wave either by geography or by policy.

### What it means

Three things stand out to me.

First, **the interface changed more than the model did**. For a couple of years, computer-use demos have felt like watching someone fill in a form through a keyhole: screenshot, wait, click, wait. Streaming video and audio into the model and letting it act on a live feed is a much more natural fit for how agents should work, and it explains the speed more convincingly than any model upgrade. I'd expect every serious agent harness to copy the streaming perception idea before long.

Second, **speed makes the review problem sharper, not softer**. OpenAI says safeguards check what Skydive is about to do in real time, and that it pauses for a few seconds before sensitive actions like sending a message or permanently deleting files. That's sensible. In my day job, though, "pause for a few seconds" is not what passes change control - named approvals and an audit trail are. OpenAI's data-retention note is worth reading twice: screens and microphones aren't recorded, but a text summary of what was on your screen can be kept if a safety check triggers. In a bank, that's a conversation with compliance long before it's a productivity win. ZDNET's "dangerously eager" is the right instinct: a fast agent that can click anything on your desktop needs guardrails designed for speed too.

Third, **I'm pricing it per completed task again**. The question isn't whether Skydive is faster than clicking; it's whether the 25 hours on Pro 500 turns into finished work I'd trust. For now I can't test any of that: macOS only, Pro tier, and my daily machine is a Windows IdeaPad. What I can say is that the design direction is right. Screenshot loops were scaffolding. Streaming the screen into the model is how computer use should have worked all along.

My verdict: worth the attention even if you can't run it. I'll be watching how OpenAI's real-time safeguards hold up under real workloads, and I expect the streaming agent loop to show up in open-source harnesses within weeks. The cursor is no longer only yours on a Mac, and that changes what "using a computer" means.
