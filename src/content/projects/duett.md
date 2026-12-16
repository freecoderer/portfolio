---
title: 'Duett: Music-Based Dating Service'
description: 'A dating service that matches people through their playlists, built across a React frontend and a Java Spring backend.'
publishDate: 'Nov 15 2024'
isFeatured: true
category: 'music'
company: 'Side project'
seo:
  image:
    src: '/008.png'
    alt: Duett app screens
---

![Duett app screens](/008.png)

## In short

Duett is a dating service that starts the conversation with music. People connect their playlists, see the artists and genres they share with someone, and match on that overlap before they ever see a bio. It grew out of [Mylist](/projects/mylist/), my earlier music-taste community, and was built by DINO, the university startup club I led. Duett passed the first stage of Korea's government-backed Pre-Startup Package.

## Goals

- **Better first conversations:** shared taste in music gives two people something real to talk about.
- **Low-effort profiles:** playlists do most of the work of describing who you are.
- **A backend that can grow:** handle matching and chat without slowing down as more people join.

## What it does

- **Music-first profiles:** favourite artists, genres and playlists, with the overlap highlighted for each potential match.
- **Playlist import:** playlists are pulled in through the YouTube API.
- **Secure sign-in:** JWT-based authentication with email verification and hashed passwords.
- **Chat:** APIs for real-time messaging once two people match.

## How it was built

- **Backend:** Java Spring with PostgreSQL. I designed the schemas for profiles, playlists and chat logs, and the REST APIs for sign-in, playlist upload and matching.
- **Frontend:** React, connected to the backend APIs for live data.
- **Performance:** caching for repeated playlist lookups and load balancing for concurrent users.

## What I took away

- Frontend and backend work went fastest when both sides agreed on the API contract first.
- Early users said the shared-music view made it easier to start talking, which was the whole point.
- Next steps would be smarter compatibility scoring, more streaming services such as Apple Music and YouTube Music, and group matching around concerts and music events.

## Links

- Website: [duett.bio](https://duett.bio) (Korean only)
