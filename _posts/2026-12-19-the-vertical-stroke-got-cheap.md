---
layout: post
title:  "The Vertical Stroke Got Cheap"
date:   2026-12-19 19:55:19 +0530
comments: True
categories: [Life & Career]
excerpt_separator: "<!--more-->"
---

Most of my career fits the T-shaped template, at least on paper. I spent ten years as a mainframe developer, the next nine as a .NET developer and the last three working in Java and Python, mostly on agents, chatbots and RAG systems. Three chapters and a lot of unlearning. The languages changed, the tooling changed, and every few years I had to be the beginner again.

The advice I heard for most of that time was simple: be T-shaped. Go broad across disciplines, yes, but pick one thing and go deep. The horizontal bar was supposed to make you interesting; the vertical stroke was supposed to make you valuable.

I still think depth matters. Part of me resists where this is going, because depth is what got me a seat at the table. But I've come to think the execution half of that vertical stroke is getting cheaper. A model can now draft the pipeline, wire the dashboard, write the tests and explain the error message. What it can't do is tell me what we should build, what we should never expose or who signs off when the answer is wrong.

So I've been wondering whether the T is still the right shape. What if the better bet is an underscore: broad foundations across several fields, with depth pulled in wherever the problem needs it? The vertical stroke doesn't disappear. It just stops being the only thing holding you up.

I don't have a tidy theory here. These are notes from the middle of the change, not from the other side of it.

<!--more-->

### The dashboard and the job scheduler

Take software engineering, the field I know best. Someone with no formal software background can now sit down with Claude, GPT or one of the coding agents and get a working dashboard out the other end. A couple of data sources, a few charts, an API, a deploy somewhere. That is exciting, and I don't want to sound like I'm sneering at it. More people can build useful things now, and a lot of them are building things they would never have attempted five years ago.

The demo can be impressive. The interesting part is what happens when it meets its first real user. A source changes its schema. A query gets slow. Someone feeds it bad data. The person who has to maintain it next month doesn't understand how it was put together. AI can help with all of that too, if you know what to ask for and how to judge the answer. But it won't stop you from shipping something that looks finished and behaves like a liability. The gap between "it works" and "I trust it" is where most of the real work has always lived.

Now ask the same person to build a job scheduler — the unglamorous thing that runs recurring work in the background: nightly reports, cleanup tasks, reminder emails, file syncs. They might get a basic version running: a cron expression, a worker loop and a table of jobs. The model can generate all of that, explain the configuration and help when a run fails. But would they know what makes a good scheduler, or what happens when a job takes longer than its interval and the next run starts while the first is still going? Someone still has to decide how to stop overlapping runs, make handlers idempotent so a retry doesn't send the same email twice, handle a poison job that fails every time without blocking everything behind it, cope with missed runs after downtime and daylight-saving changes, shut down gracefully mid-job and know which failures should retry quietly and which should wake a human. None of that shows up in a tidy "job created" confirmation.

**AI has lowered the barrier to building things. It has not lowered the barrier to building them well.**

### What the model can't sign off on

Now flip the background. Put the same problem in front of someone who has spent years in software engineering, even if they've never built a scheduler. They understand distributed systems, databases, retries and idempotency, and a reasonable amount about concurrency and failure handling. Two years ago they would have reached for an established scheduler such as Quartz or Hangfire, and that would have been the sensible call. Today they can point a coding agent at the problem and end up with something small and purpose-built: a daily report at six, a weekly cleanup, a handful of reminder emails, and none of the enterprise features they were never going to use. It isn't always the right answer. Mature scheduling products carry years of operational scar tissue around missed runs, daylight saving, duplicated jobs and auditing, and building your own scheduler is still a real commitment. But the economics of trying have changed.

The difference isn't that one person has AI and the other doesn't. Both have it. One of them can tell whether the output is any good.

I feel this at work, building agents and RAG systems. The model is happy to draft the retrieval pipeline, the prompts and the evaluation script. What it can't do is decide which data the agent should never see, what has to be documented so someone else can check it later or who is accountable when the answer is wrong. That part is still mine. A scheduler is the same story with different nouns: the model can produce something that fires on time; someone has to own whether it should fire once, fire again after a failure or wake a human at 3am.

### When your edge stops feeling like an edge

There is a quieter part of this that doesn't get discussed as much: what it does to your head.

For most of my career, competence was part of my identity. I was the person who knew how the system worked, who could be handed a strange problem and come back with an answer. That is a comfortable thing to be. It is also a fragile thing to build a sense of self on.

When a model produces in thirty seconds something that took me years to learn, it stings. Not because I think the model understands it (I know it doesn't), but because the market price of part of what I knew just moved. I don't think that feeling is vanity. It is the natural reaction of anyone who invested years in a skill and is watching the obvious part of it get automated.

The trap is responding by defending the old identity: insisting that a model could never do what we do, or retreating into the parts of the craft that feel like craft for its own sake. The more useful move, I've found, is separating the parts of our value that were really about production from the parts that were always about judgement. Production is getting cheaper. Judgement — knowing what matters, what can go wrong, what "good" looks like and who has to live with the result — is not. An identity built on being the fastest person to produce the work makes for a rough decade. One built on working out what should be built, and whether it's right, stands on steadier ground.

I'm not sure I've fully made that shift myself. Some days I still miss being the person with the answer. But I'm trying to get more comfortable with being the person with the better questions.

### The middle of the craft

When people talk about AI and expertise, they usually reach for extremes: the top 1% will be fine, the top 0.001% will be fine, everyone else should be nervous. I don't find those numbers very useful, because they sound precise without being measured. Still, there's something real underneath them. A lot of professional value has come from being reliably competent at work that is well documented, repeatable and hard to learn from scratch. That is the kind of work models are getting good at.

The frontier work, the kind that creates genuinely new knowledge, will keep needing deep specialists for a long time. I don't know for how long, and I don't think anyone who claims to know is being straight with you. The awkward part is the middle, because that's where most of us actually work. I don't think the middle disappears. But I do think it gets less comfortable if the only thing you brought to it was knowing the steps.

### Foundations matter more, not less

Judgement isn't a generic substance you can apply to anything. You can't review a scheduler if you don't know what it does when the previous run hasn't finished yet. You can't challenge an architectural suggestion from a model if you don't know what a normal architecture looks like. You can't spot the duplicate-send bug in a convincing-looking snippet if you've never learned how idempotency, locking and retries actually work.

Recognition is not the same as understanding. A model can show you a pattern that looks familiar and be wrong in a way you won't notice until it's in production. The only defence I know is having enough of a mental model to know what you'd expect, what would surprise you and what you'd need to check.

AI has made answers cheap. It has made explanations cheap too. What's still expensive is knowing which answer is wrong, which explanation is hand-wavy and which assumption the whole design rests on. Without foundations, you're mostly borrowing the model's judgement. With them, you get to use your own.

I still think learning first and building second is the safer order when the stakes are real. But how you learn has changed. You can ask a model to explain how a scheduler stops the same job running twice, push back when it glosses over a step, ask for a counterexample, then test it with a job deliberately slower than its interval. That is a very different use of the tool than asking for a finished artefact. It is closer to having a patient tutor who will explain the same idea three times without making you feel slow. The trap is that the artefact is right there, and the tutor is optional. Optional things get skipped.

### Not just a software story

I'm using software because it's what I know, but the same pattern is showing up in almost every desk job. Anywhere a large part of the work is producing something that can be specified — a first draft, a standard analysis, a summary, a routine design, a report, a piece of code — the cost of getting to a passable version is collapsing. That doesn't make the field easy. It moves the value to the parts that were always hard: framing the problem, gathering the right context, understanding the person in front of you, judging whether the output is any good and taking responsibility when it isn't.

A doctor still has to decide whether the summary matches the patient in front of them. A lawyer still has to know which clause matters. A teacher still has to know which explanation will land with this kid on this day. The tools change what gets produced. They don't change who has to stand behind it.

If anything, that makes the foundations more valuable, not less. When a plausible answer costs almost nothing, the scarce thing is someone who can tell the plausible answer from the right one. That is a general professional skill now, and it's about to matter everywhere.

### What the underscore actually means

A T spends most of its learning budget going deeper along one line. An underscore spends more of it going wider along the base. Instead of asking *"what am I the best in the world at?"*, it asks *"what do I understand well enough to connect?"* Software, economics, psychology, biology, design, maths, business, architecture. Not to become an expert in all of them (that's neither realistic nor necessary), but to understand enough to recognise a problem, ask a better question and notice when two fields are circling the same idea in different words. Then, when a problem needs depth, you go and get it. You read. You ask. You use AI to get up to speed. You bring in someone who has spent a career inside that boundary.

I can already hear the objection: an underscore is just a generalist with a nicer name. Fair. Breadth without foundations is just knowing a little about a lot, and that has never been a career strategy on its own. The distinction I care about is that the underscore has a real base underneath it: enough grounding in several fields to think properly in them, plus the ability to pull a vertical stroke down when the situation demands it. The old generalist collected topics. The underscore builds foundations.

### What breadth buys you

Some of the most interesting ideas live between fields. Knowing a little about how people make decisions changes how you design a default or an alert. A bit of economics changes how you read an architecture trade-off. A passing interest in biology can give you a different way to think about a computing problem. Specialists see further inside their own territory, and that matters. But someone who has walked around the edges of several territories is more likely to notice when a problem has been framed the wrong way.

I don't think that kind of range can be downloaded from a model. You get it by being curious for a long time, by being willing to be the beginner in the room again and again. AI just makes being a beginner cheaper. You don't need three years of neuroscience before you can ask a useful question about it. You need enough grounding to know which question is worth asking and to recognise when you're out of your depth. Curiosity becomes a practical advantage here because it gives you more places to look when the obvious answer stops working.

### The failure mode of the underscore

The obvious failure mode of all this is the person who is interested in everything and useful at nothing. I've met that person. Some days I worry I am that person. Breadth without a spine is just a series of hobbies.

The underscore only works if you bring something solid to it: enough depth somewhere to know what real understanding feels like, enough discipline to learn a new field properly instead of skimming its vocabulary and enough honesty to say when you've reached the edge of what you know. That last one is harder than it sounds. AI is very good at making a shallow pass feel like understanding. You read a confident explanation, ask two follow-up questions, and suddenly you feel entitled to an opinion.

The test isn't whether you can talk about a field. It's whether you can do something useful in it, spot a bad answer or ask the one question that makes the expert pause. If you can't do any of those, you're not broad. You're just spread thin.

### Specialists aren't going away

I don't think everyone should abandon depth. There are fields where the cost of being wrong is measured in lives, and no amount of broad curiosity replaces twenty years in the trenches. Medicine, aerospace, cryptography, advanced mathematics — we need deep specialists in all of those, maybe more than ever. Even in ordinary work, domain depth is what lets you smell a bad idea before the tests do. And you still have to get hired for something specific. "Broadly curious" is not a job title.

The old deal — spend the early part of your career going deep in one thing, then coast on that moat — looks shakier to me than it did. The moat fills in faster than it used to. Knowing how to learn the next adjacent field, ask decent questions in it and connect it back to what you already know is starting to look like the main thing that keeps you useful, not a nice extra.

### What actually helps

I don't have a neat checklist for any of this, and I'm suspicious of people who do. But a few habits have made the difference for me:

- **Learn the layer below what you're building.** I don't need to write a scheduler from scratch to use one well, but I do want to understand idempotency, retries, overlapping and missed runs, and what happens when a worker dies mid-job. That's the layer where AI output either earns trust or doesn't.
- **Ask for the explanation, not just the artefact.** When I get code I don't fully understand, I make the model walk me through its assumptions and failure modes, then check the parts that matter. If I can't follow the answer, I'm not ready to ship it.
- **Write down what "good" looks like before asking for output.** Even a rough list of constraints, failure cases and tests changes the result. It also shows me exactly what I don't understand yet.
- **Spend a little of the saved time on a neighbouring field.** Not a second degree. One book, one course, one small project that sits next to what I already do. The connections rarely show up on day one. They show up later, when a problem stops looking like the one you've seen before.
- **Stay a beginner somewhere on purpose.** Keep one thing you're genuinely bad at and keep doing it. It keeps the feeling of not knowing familiar, which matters when the tools around you are designed to make not knowing feel like a temporary inconvenience.
- **Call the specialist when the downside is real.** Breadth is not a licence to wing it. Knowing where your understanding stops is part of the skill, and so is knowing when to bring in someone who does that work full-time.

### The shape I'm betting on

None of this means I regret the ten years I spent on mainframes, or the nine after that in .NET. The vertical stroke is what lets me look at a model's output and know which parts smell wrong. It's also what paid the bills. But when I look back at my own career, the moves that felt most like starting over — mainframes to .NET, .NET to Java, Java to Python — are the ones that gave me most of my useful perspective. Each one made the next unfamiliar thing a little less intimidating.

The shape I want for the next ten years looks a little different: less time trying to be marginally deeper at what I already know, more time getting solid enough in other fields to see what I've been missing.

Not to know everything. Just to understand enough to ask better questions, and to know where to dig when the answer has to be right.

I don't think the deepest T is going away. We will always need people who can go further down than anyone else in the room. But I know which shape I'm betting my next decade on: a wide base, a serious appetite for unfamiliar fields and the judgement to pull depth in wherever the problem demands it.

Maybe the future doesn't belong to the deepest T. Maybe it belongs to the widest underscore.
