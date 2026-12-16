---
title: 'Home Automation with a Raspberry Pi and a Weather API'
description: 'A Raspberry Pi prototype that drives lights, a fan and a servo from live OpenWeatherMap data.'
publishDate: 'jul 11 2019'
isFeatured: false
category: 'early'
seo:
  image:
    src: '/oai1.png'
    alt: 'Raspberry Pi home automation circuit'
---

![Raspberry Pi home automation circuit](/oai1.png)

## In short

A team project to control home devices from live weather data. A Raspberry Pi reads the OpenWeatherMap API in Python and switches LEDs, a DC fan and a servo motor depending on the conditions outside.

## Why

- **Energy:** power devices only when they're needed.
- **Time:** automate lights and temperature.
- **Protection:** react to outside conditions such as fine dust.

## How it was built

- Raspbian on a Raspberry Pi, controlled remotely over SSH.
- Python scripts to fetch weather data and drive the GPIO pins.
- Circuits for the LEDs, fan and servo.

## Looking back

We aimed for app-based control and ended up with automation over SSH from a phone. Scoping down to something that works was the most useful lesson.

## Links

- Report: [Google Drive](https://drive.google.com/file/d/1dn1SqxP14sGAGv53TSZovEV5pErJZEtP/view?usp=sharing) (Korean)
