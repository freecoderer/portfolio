---
title: 'Vocal Profile Calibrator: Measuring My Singing Range'
description: 'A personal app that measures a singer''s comfortable range with Praat, guides singers without perfect pitch using a live tuner, and checks melodies against the profile.'
publishDate: '2026-07-12'
isFeatured: false
category: 'personal'
company: 'Personal project'
role: 'Designer and developer'
period: 'Jul 2026'
---

## In short

A melody only works if the singer can sing it comfortably. Vocal Profile Calibrator measures a singer's real range, saves it as a **voice profile**, and checks new melodies against it, so songs start in a key that fits the voice. It plugs into [Auto Composer](/projects/auto-composer/), so the melodies it suggests stay inside my range.

## How it works

1. **Prepare and check the mic:** short instructions and a quality check before measuring.
2. **Explore:** a live on-screen tuner shows the note, cents and a "hold" ring while you find your lowest and highest notes, so singers without perfect pitch can follow along.
3. **Guided test:** descending and ascending runs, then a retest at the boundaries.
4. **Analyze:** each recording is analyzed with **Praat**, the phonetics toolkit, running locally; the browser never guesses the pitch. Grading is lenient by default (within 60 cents) with a strict mode.
5. **Review and save:** the measured range is shown on a piano keyboard and saved as a `voice-profile.json` file.
6. **Validate melodies** against the saved profile.

## How it's built

Next.js and TypeScript, a Praat script for non-interactive pitch analysis, Zod-validated API routes, and Vitest tests.

## What it taught me

Feedback a singer can understand in the moment, like the live tuner, matters as much as a precise measurement at the end.

## Links

- GitHub: [freecoderer/vocal-profile-calibrator](https://github.com/freecoderer/vocal-profile-calibrator)
