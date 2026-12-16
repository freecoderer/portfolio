---
title: 'Java Chat App with a Built-In Music Player'
description: 'An early multi-user chat app in Java with sockets, multithreading, file sharing and a music player so people could listen while they chat.'
publishDate: 'Dec 11 2019'
isFeatured: false
category: 'early'
seo:
  image:
    src: '/jchat.png'
    alt: 'Java chat app screenshot'
---

![Java chat app screenshot](/jchat.png)

## In short

In 2019, before I had ever used GitHub, I built a chat app in Java. It covered the basics of real-time messaging, and because I couldn't imagine chatting without music, it also had a built-in music player.

## What it does

- Sign-up and login.
- Real-time one-to-one and group chat.
- File sharing inside conversations.
- Notifications for new messages.
- **Music playback while you chat.**

## How it was built

- **Java** for the client and server.
- **Socket programming** for real-time messaging and **multithreading** to handle several clients at once.
- **MySQL** for user data and chat history.
- A Java desktop GUI for the client.

## Looking back

This project taught me how real-time systems work underneath: connections, threads and state. It's also an early sign of a pattern. Whatever I built, music found its way in. Today it's the whole job.

## Links

- GitHub: [freecoderer/chat_java](https://github.com/freecoderer/chat_java)
