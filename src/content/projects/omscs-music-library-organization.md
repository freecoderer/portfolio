---
title: 'Organizing a 1,000-Song Library: Redesigning Music Categorization'
description: 'My Georgia Tech HCI project: needfinding, three prototypes and a hybrid AI design that lets listeners sort a huge liked-songs library by mood, genre and era.'
publishDate: '2026-11-30'
isFeatured: true
category: 'study'
company: 'Georgia Tech OMSCS'
role: 'CS 6750 Human-Computer Interaction, individual project'
period: 'Spring 2026'
---

## In short

Heavy listeners save songs with one tap, and after a few years they have a library of a thousand tracks that is almost impossible to browse by mood or genre. For my individual project in **CS 6750: Human-Computer Interaction** at Georgia Tech, I went through two full rounds of the design life cycle to redesign how listeners turn a large "liked songs" library into the playlist they actually want.

_A student design concept built on a public streaming app's interface for study purposes. It is not affiliated with or endorsed by any streaming service._

## The problem

My own liked-songs library has about 1,000 tracks, from shoegaze and dream pop to alternative R&B and ambient. The built-in filters only offer a handful of preset categories, so the moment you want something specific, such as coldwave or "90s grunge", you are back to moving songs one by one.

## Needfinding

- **Survey of 34 music-streaming listeners.** 73.5% had more than 100 liked songs, but only 29.4% used the built-in filter chips, citing low awareness, distrust of the algorithm and preset tags that don't match how they think about music. 70% were frustrated that they couldn't combine filters, 50% by the lack of niche subgenres, and about 53% said algorithmic mixes don't replace a collection they control. **82.4%** said they would use a tool that let them set their own sorting rules.
- **Heuristic evaluation** of the current interface, which showed a gap between the preset tags and the listener's own mental model of their music.

## Three ideas, tested

From 20 brainstormed ideas, I prototyped three:

1. **Custom filter chips:** listeners create their own tags and combine them with AND and OR.
2. **Smart filtering engine:** rule-based filters with menus and sliders for tempo, release year and genre.
3. **Conversational AI filter:** type or say "show me my 90s grunge songs" and the list filters itself.

Five participants, including colleagues from the music industry, tried each prototype in remote think-aloud sessions and rated them. Custom chips gave the strongest sense of control, the AI filter was the fastest and least effortful, and the rule engine was transparent but tiring to configure. The key finding was a **trust problem:** people liked the AI's speed but wanted to see why each song was chosen.

## The final design

A hybrid that keeps the speed of AI and gives control back to the listener, built as a medium-fidelity Figma prototype on a familiar mobile music-app layout and demonstrated in a video prototype:

1. **Natural-language entry:** a search bar inside the library replaces the fixed preset chips.
2. **Transparent processing:** the app shows what it is doing ("analyzing your request", "detecting mood and genre"), so the result never feels like a random shuffle.
3. **Adjustable AI filters:** the result comes back as editable chips for year, genre and mood, so listeners can fix the AI's interpretation in one tap.
4. **Save to the library:** one tap turns the result into a permanent playlist.

## Final evaluation

Five heavy listeners watched the video prototype, rated it and talked it through. Efficiency rated well, since natural language skipped the menus, and the **adjustable filter chips scored highest**: being able to correct the AI gave control without extra effort. The step-by-step processing text built trust for most participants, though some wanted a simpler status. Suggestions for next time included artist, BPM and country filters, and chips that the AI generates from the prompt itself.

## What carries over

Music products live or die on trust and control. Listeners will use automation for their own collections only if they can see and correct what it did. It's the same principle behind attribution work at Neutune: show your work.

## Methods and tools

Surveys · heuristic evaluation · brainstorming · low-fidelity wireframes (Wireframe.cc) · think-aloud evaluation · Likert-scale analysis · Figma prototyping · video prototype

## Documents

- [Full project report (PDF, 31 pages)](/files/music-library-hci-report.pdf): needfinding, all three prototypes, evaluation data and the final design. My contact details are removed.
