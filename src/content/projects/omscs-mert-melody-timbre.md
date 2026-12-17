---
title: 'Does an AI Music Model Hear the Melody or the Instrument?'
description: 'My Georgia Tech OMSCS cognitive-science project: a controlled test of whether MERT, a self-supervised music model, matches the same melody across instruments.'
publishDate: '2026-12-01'
isFeatured: true
category: 'study'
company: 'Georgia Tech OMSCS'
role: 'CS 6795 Cognitive Science, final project'
period: 'Fall 2026'
---

## In short

If you play the same melody on a piano and then on a clarinet, people still recognize it as the same tune. Do AI music models? For my final project in **CS 6795: Introduction to Cognitive Science** at Georgia Tech, I built a controlled test of [MERT](https://huggingface.co/m-a-p/MERT-v1-95M), a self-supervised music-understanding model, to see whether it matches a melody across instruments or gets pulled toward whichever candidate sounds like the same instrument.

_An independent course project, done only with public models, tools and papers; no Neutune data or models were used, and Neutune did not review it. See all my [Georgia Tech coursework](/projects/omscs-graduate-study/)._

## The question

Music search, recommendation and attribution tools often compare tracks through an audio embedding. In those tools, the melody should matter more than the instrument. I asked: **when the wrong answers are played on the reference's instrument, does the model still pick the right melody?**

## How I tested it

- **Stimuli:** 24 "melody families", each with an original 16-note melody and three decoys that use exactly the same pitches and rhythm in a different order.
- **Instruments:** grand piano, nylon-string guitar, marimba and clarinet, rendered from MIDI with FluidSynth (384 audio files).
- **Trials:** each trial has a reference and four candidates; the correct candidate plays the same melody on a different instrument. In the **neutral** condition every candidate uses the correct answer's instrument. In the **conflict** condition the decoys use the reference's instrument. 576 trials per representation.
- **Representations:** MERT-v1-95M last-layer features averaged over time, compared by cosine similarity, against two classic baselines: MFCC (timbre) and chroma (pitch classes).
- **Rigor:** automated MIDI and audio QA (missing notes, clicks, clipping, cut-off tails), a configuration locked by hash before the main run, family-level analysis with bootstrap confidence intervals, and an independent script that reproduced all 255 reported numbers.

## What I found

| Representation | Neutral accuracy | Conflict accuracy |
| --- | --- | --- |
| MERT-v1-95M | 0.378 | 0.000 |
| MFCC | 0.233 | 0.000 |
| Chroma | 0.413 | 0.118 |

_Chance is 0.25. Values are means across 24 melody families._

- MERT did better than chance when the instrument couldn't help it, but it **failed every one of the 288 conflict trials**: a different melody on the same instrument always scored higher than the right melody on another instrument.
- A simple chroma baseline did as well in the neutral condition, so MERT's above-chance score alone doesn't prove its averaged features capture note order.
- With this way of using the model, **timbre outweighed melody**.

## Why it matters for music tech

If a search or attribution system uses averaged embeddings like these, it may prefer "the same instrument" over "the same song". Evaluation sets for music search should include decoys that share the query's timbre but not its melody, and should always include simple baselines. Neutral accuracy alone would have hidden this failure completely.

## Limitations

Synthetic single-line melodies, one SoundFont, four instruments, one averaging method and one similarity rule. Frame-level features, other layers or time-aligned comparisons may behave differently, which is the natural next experiment.

## Skills

Experiment design · music information retrieval · audio rendering and QA · Python, librosa, FluidSynth, Hugging Face Transformers · bootstrap statistics · technical writing

## Documents

- [Presentation slides (PDF, 6 pages)](/files/mert-melody-timbre-presentation.pdf): the question, the test design and the main results.
