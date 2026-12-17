---
title: 'Context Switch: Helping Busy People Pick the Next Task'
description: 'Georgia Tech HCI team project: survey, review mining, three prototypes and a hybrid design that recommends one next task and explains why. Rated above neutral on all 10 items.'
publishDate: '2026-11-28'
isFeatured: false
category: 'study'
company: 'Georgia Tech OMSCS'
role: 'CS 6750 Human-Computer Interaction, team project'
period: 'Spring 2026'
---

## In short

People who juggle work, school and personal to-dos often have every task written down and still can't decide what to start. With two classmates in team **Context Switch**, I designed a task app that recommends **one confident next action**, explains why, and stays easy to override.

## What we found

- **Survey (31 people):** 74% were both students and working professionals, 90% called their week busy or very busy, and 48% often spend more than five minutes deciding what to start. 71% kept a second list just to pull out their "next few tasks".
- **Deadline first, then paralysis:** 27 of 28 respondents rank deadline first, but ties between equally urgent tasks were a common trigger for freezing.
- **Open to help, if it's transparent:** 64% would follow an AI suggestion, but only with visible reasoning and easy override.

## The design

We tested three prototypes (role-based workspaces, preset tie-breaker rules, and a recommender that learns from skips) and combined their strongest parts:

- a **recommended card** on top of the full list, with a collapsible **"Why this task?"** panel showing the deadline, effort, energy and context rules and which one decided;
- **context chips** to focus on work, school or personal tasks with a tap or a swipe, without hiding the rest;
- quick **energy and available-time** controls that re-rank instantly;
- **skip feedback that only appears after three skips**, so the common case stays silent.

## Results

In the final evaluation with **23 participants**, all 10 rating items scored clearly above neutral (means from 4.00 to 4.39). The recommended card and context tabs were the most appreciated features; first-time setup effort and how the rules are weighed were the main things to improve.

## My role

I proposed the project idea, set up the needfinding survey and recruited participants, mined app-store reviews with a Python scraper and coded them into usability pain points, designed and ran the brainstorming and voting process, analyzed the first evaluation (quantitative and qualitative), recorded and produced the video prototype, drafted the introduction to the final results, and did the final review and submission.

## Methods and tools

Surveys · app-review mining (Python) · heuristic evaluation · brainstorming and dot voting · wireframes · Wilcoxon and descriptive statistics · HTML/CSS/JavaScript prototype · video prototype

## Documents

- [Team report (PDF, 91 pages)](/files/context-switch-team-report.pdf): survey, review mining, prototypes, both evaluations and the appendices. Written with Hyojung Lee and Lipsa Priyadarsini; contact details are removed.
