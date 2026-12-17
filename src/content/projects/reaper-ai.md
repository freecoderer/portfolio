---
title: 'reaper-ai: A Natural-Language Music Production System on REAPER'
description: 'A personal system that lets me produce in REAPER by talking to it: arrange, mix, master and design effects through conversation, with every change verifiable and undoable.'
publishDate: '2026-08-20'
isFeatured: true
category: 'personal'
company: 'Personal project'
role: 'Designer and developer'
period: '2026'
---

## In short

reaper-ai is my attempt to build a **natural-language production layer on top of the REAPER DAW**. I record or import a part, then ask for what I want, such as "make drums that fit this", "make the chorus bigger" or "master this for streaming, but keep it dynamic", and the system turns the request into real, editable changes in the REAPER project. It is a personal tool first: I built it for my own music.

## The design principle

The language model is never allowed to touch REAPER directly. It only writes a structured production plan, and everything after that is deterministic:

```text
Request → production plan (JSON) → command compiler → validation
        → C++ executor inside REAPER → state check → one undo step
```

REAPER stays the single source of truth. The system reads the actual project state before it changes anything, checks the result afterwards, and wraps each change in a transaction so that "undo that" always works.

## What it can do

- **Understand the source:** analyze the groove and harmony of selected audio or MIDI.
- **Accompany:** write drum and bass parts that fit the selected material, and create MIDI parts from scratch.
- **Arrange:** create and edit song sections and apply changes to a section or a bar range.
- **Mix and master:** high-level mix intents ("push the guitar back"), render-based mix analysis, and a master-bus mastering pass.
- **Sound design:** choose installed plugins by capability, build FX chains and automate them over sections or the timeline.
- **Custom effects:** describe an effect, and a validated DSP graph is compiled into a REAPER JSFX effect, including audio-reactive effects driven by another track. The model never writes the effect code itself.
- **Advice → apply → verify → undo:** an advisor reviews the project, and its suggestions can be applied, checked and rolled back. Named project versions can be captured and restored.
- **Safety:** destructive steps such as mastering or restoring a version ask for confirmation, and plugins can only be installed from an allowlist with checksum verification.

## How it's built

- A **C++17 REAPER extension** that executes a deterministic JSON command language over a local connection.
- A **Python agent** with a local chat interface, plus an **MCP server** that exposes 40+ production tools to external AI agents.
- Runs on **Windows and Linux**, including headless REAPER on a server, with end-to-end tests that drive a real REAPER instance.

## What it taught me

Most of the work in AI music tools is not the AI. It is defining what the system is allowed to do, verifying that it did it, and making every step reversible. Producers will only hand over control to tools they can trust and undo, the same lesson I apply to the products I ship at work.

## Links

- GitHub: [freecoderer/reaper-ai](https://github.com/freecoderer/reaper-ai)
