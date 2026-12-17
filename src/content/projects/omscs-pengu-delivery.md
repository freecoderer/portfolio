---
title: 'Pengu Delivery: Map Design, Scoring and Sound for a Physics Game'
description: 'Georgia Tech game design team project in Unity: a delivery penguin sliding across ice. I designed the maps and ice puzzles, worked on the scoring metric, and added the sound effects and music.'
publishDate: '2026-11-27'
isFeatured: false
category: 'study'
company: 'Georgia Tech OMSCS'
role: 'CS 6457 Video Game Design, team project'
period: 'Spring 2026'
---

## In short

**Pengu Delivery** is a 3D action game in Unity made by a team of five, The Penguins. You play Pengu, a delivery penguin at an Antarctic research station who has to carry fish across unstable ice, collecting as many as possible before time runs out without getting caught by patrolling seals.

## The game

- **Physics-based movement:** waddle on high-friction snow for control, slide on low-friction ice with momentum, or belly-slide for top speed with less steering, using a custom Rigidbody character controller.
- **Risk and reward:** bonus fish sit in hard-to-reach places or near seals.
- **Living hazards:** ice bridges break if you stay on them too long, and crates can be pushed to block enemies or bridge gaps.
- **Enemy AI:** seals were designed as a finite-state machine that patrols, investigates noise and chases the player with pathfinding.

The team took it from pitch to alpha, playtesting and the final release.

## My part

- Designed the **maps** for the easy and medium levels, including an alternate easy route.
- Built the environment puzzles: **breakable ice**, bridges, invisible boundaries and level-specific gimmicks.
- Worked on the **metric algorithm** behind fish collection and scoring.
- Added the **sound effects and background music**.

## What it taught me

Sound is part of game feel. A slide or a cracking ice bridge feels right only when the audio lands with it, the same way timing makes or breaks a music app.

## Tools

Unity · C# · Git

## Documents

- [Game proposal (PDF, 2 pages)](/files/pengu-delivery-proposal.pdf) and [pitch deck (PDF, 9 slides)](/files/pengu-delivery-deck.pdf) by The Penguins: Yiting Liu, Michelle Shi Hui Lim, Sushma Sharma, Dong Hyeon Kim and Hua-Rong Hsu.
