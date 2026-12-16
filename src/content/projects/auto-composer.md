---
title: 'Auto Composer: Song Blueprints for Bedroom Producers'
description: 'A personal web app that turns a short idea or a reference song into an indie song blueprint: sections, guitar and piano voicings, an arrangement matrix and Ableton effect chains.'
publishDate: '2026-08-10'
isFeatured: false
category: 'personal'
company: 'Personal project'
role: 'Designer and developer'
period: 'Jun – Aug 2026'
---

## In short

When I sit down to write, the hardest part is often the structure: what the verse does, where the chorus lifts, who plays what. Auto Composer turns a small amount of musical input into a **slim, guitar-based indie song blueprint** that I can take straight into Ableton Live. I built it for bedroom producers like me who want structure and arrangement ideas without drowning in options.

## What it does

- **Prompt mode:** describe the song in one sentence; the app infers key, tempo and progressions.
- **Structured mode:** set the key, mode and core chord progression yourself.
- **Reference mode:** analyze a reference song locally to detect its key, tempo and chords, edit and transpose them, then generate a new blueprint *inspired by* it, never a copy. Genre and similar-artist metadata from MusicBrainz and Last.fm add context.
- **The blueprint:** an overview, section-by-section plans with chord voicings, an arrangement matrix of who plays what and where, and Ableton stock-device chains with bedroom-production tips.
- **Playable by design:** guitar parts are limited to strummed patterns so that what it writes is something I can actually play, and chord diagrams are shown for both guitar and piano.
- **Hear it:** chord playback in the browser, plus transpose without regenerating.
- **Keep it:** export to Markdown or JSON, with a history that syncs across my own devices.

## How it's built

- **Next.js** with TypeScript and Tailwind CSS, **Zod** schemas to validate every model output, and **SQLite** for history.
- A **two-stage AI pipeline:** one model writes the creative draft, and a second converts it into strict, validated JSON. Failures surface as clear errors instead of silent fake results.
- A separate **music-information-retrieval service** (Python, FastAPI, Celery and Redis) for chord, key and tempo detection.
- Music theory with **Tonal**, playback with **Tone.js**, waveforms with **wavesurfer.js**, and a test suite in **Vitest**.

## What it taught me

Good creative tools hand you a starting point, not a finished song. Constraints such as playable guitar parts and an "inspired by, never copied" rule made the output more useful, and more honest.
