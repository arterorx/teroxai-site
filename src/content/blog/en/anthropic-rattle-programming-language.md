---
title: "Anthropic's Rattle language, explained for people who ship with AI"
description: 'Rattle is a new programming language by Anthropic that proves code correct. What it does, what it cannot do, and one real bug it makes me think of.'
date: 2026-12-19
lang: en
translationOf: anthropic-rattle-programmiersprache
cover: rattle
---

On 17 December Anthropic put a new programming language on GitHub. It is called [Rattle](https://github.com/anthropics/rattle), it looks like Rust, and it can refuse to build your program until there is a proof that the code does what you promised.

I build apps with AI agents and I don't read every line they write. So a language made for exactly that situation got my attention.

One thing up front: I have not run Rattle. It only works on x86-64 Linux, and building the compiler takes four to six hours on a 12-core machine with 32 GB of memory. I have a MacBook Air. I went through the repository and its docs with Claude, which is also made by Anthropic, and this is what I took from it.

## What Rattle does

You write down what a function has to do. Rattle calls this a contract. Then somebody writes the code, and somebody writes a proof that the code keeps the contract. A checker goes through the proof and either accepts it or refuses it.

That somebody can be an AI. The checker is an ordinary program, so it does not matter how confident the AI sounds.

![How Rattle works: you read the contract, AI can write the code and the proof, and a checker accepts the proof or the build fails](../../../assets/blog/rattle/flow-en.png)

Anthropic says why they built it in the README: they see this kind of checking as critical for the time "when LLMs write most code".

## What it looks like

This is a small example from [Anthropic's guide](https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md). The function returns the larger of two numbers.

![The Rattle function max with notes: total means it never crashes and always finishes, ensures is the promise that the result is the larger of x and y, and the body is the code that has to keep it](../../../assets/blog/rattle/contract-en.png)

The code in the last block could be Rust. The new part is the `ensures` line. It does not run when the program runs. It is the promise, and the build fails if nobody can prove it.

## How a proof differs from a test

A test tries a few inputs. A proof covers all of them.

![Four tests check 4 pairs of numbers, one proof covers all 65,536 possible pairs](../../../assets/blog/rattle/tests-vs-proof-en.png)

With numbers from 0 to 255 you could still try every pair on a normal computer. With two 64-bit numbers you can't, and a proof still covers them all.

## The bug it made me think of

My app [Postklar](/apps/postklar/) reads letters from German authorities and tells you the deadline. In an early version the AI model did the date arithmetic itself, and it treated "one month" as 30 days.

Say the month starts counting on 10 February 2027. One month later is 10 March. Thirty days later is 12 March.

![Calendar week in March 2027: one month ends on Wednesday 10 March, 30 days end on Friday 12 March, two days too late](../../../assets/blog/rattle/month-vs-30-days-en.png)

If you trust the second date and send your objection on 12 March, you are two days late. I fixed this by taking the arithmetic away from the model. Ordinary code counts the dates now, and [I wrote about that here](/blog/postklar-model-understands-code-counts/).

Rattle can't check what a language model answers. It could check that date code. I have not written this in Rattle, so take it as a thought experiment. The contract would say:

> The deadline is the same day of the next month. If that day does not exist, it is the last day of the month. If it falls on a weekend, it moves to Monday.

Code that adds 30 days breaks that promise, so there is no proof of it and the build fails. I like that a lot. My tests only catch this if one of them happens to use the right month.

## The catch: it proves what you wrote

Now a lazier contract for the same function:

> The deadline is later than the start date.

Adding 30 days passes. The proof is correct, the checker is happy, and the user still misses the deadline.

The `max` example has the same trap. Suppose the contract only says that the result is not smaller than either number. Then a function that always returns 255 keeps the promise.

So the work moves. You can skip the proof, but you have to read the contract very carefully. If the same AI writes the contract, the code and the proof, and nobody reads the contract, you have a proof of something and you don't know what.

Somebody has already tried this in practice. Vanja Petreski [gave seven tasks to three Claude models](https://vanja.io/anthropic-rattle/) and let Rattle's proof checker judge the answers. All 21 runs ended with an accepted proof or disproof. The post also shows a contract with one missing line, which accepts a compressor that compresses nothing.

## What Anthropic has built with it

The repository is more than a toy compiler. All numbers here are Anthropic's own, and they call them preliminary.

- **A zlib library** that unpacks files about 1.5 times as fast as libdeflate, the fastest unverified library in their test.
- **A ray tracer** that is about as fast as Intel's Embree on scenes with millions of objects, and takes 1.2 to 1.6 times as long on small ones.
- **A small compiler** with a proof that the programs it produces print the right result.

The proof checker, AnTT, also works on pure mathematics. Anthropic translated nearly all of Mathlib, the big maths library for Lean, and checked more than 230,000 theorems with it.

## What it can't do

The README starts with "Research preview. Not maintained and not accepting contributions." The rest is just as open about the limits:

- It runs on x86-64 Linux only. No Mac, no iPhone, no Windows.
- It is not security audited, and Anthropic asks you not to use it in production.
- The part that translates your source code for the prover is trusted, not proven. The docs say it silently gets some programs wrong.
- The proof checker has known holes too, and no person has read its core line by line.
- Nothing is promised about speed, memory use or what happens when the memory runs out.

The [threat model](https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md) is worth reading even if you never touch the language. Few projects list their own weak spots this openly.

## Should you use it?

For an app, no. I can't build anything for the App Store with it, and Anthropic doesn't want you to ship it anyway. It also won't replace Rust, which some posts already claim.

But I am taking one habit from it. Before I ask an AI for code where a mistake costs somebody money or a right, I write down in plain words what has to be true at the end. All of it, including the boring cases like 31 January and weekends. Then I ask for the code and for tests against that list.

That is not a proof. But it would have caught my 30 days.

