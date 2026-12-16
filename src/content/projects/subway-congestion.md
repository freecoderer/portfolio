---
title: 'Easing Seoul Subway Congestion'
description: 'A first-year team project proposing sensor-based seat and congestion information for crowded Seoul subway lines, with a C and Arduino prototype.'
publishDate: 'dec 12 2018'
isFeatured: false
category: 'early'
seo:
  image:
    src: '/subway.png'
    alt: 'Subway congestion project slide'
---

![Subway congestion project slide](/subway.png)

## In short

A team project from my first year at university. Seoul's busiest subway lines regularly ran far above capacity at rush hour; in 2017, Line 9 averaged about 175%. We proposed telling passengers where the empty seats and less crowded cars are before they board.

## The idea

- **Borrowed patterns:** cinema seat-booking screens and library seat-availability apps.
- **Sensing:** infrared sensors to detect free seats and estimate how crowded each car is.
- **Showing it:** reuse the digital advertising screens already in stations to display congestion in real time.

## Prototype

A C program that simulates seat occupancy and grades congestion from "low" to "overcrowded", and an Arduino circuit as a hardware proof of concept.

## Looking back

My first try at defining a real problem with data before jumping to a solution.

## Sources

- [Seoul subway congestion measures](http://www.newsis.com/view/?id=NISX20181120_0000478933&cID=10801&pID=14000)
- [Line 9 congestion and crime](http://www.upinews.kr/news/newsview.php?ncode=1065601981359696)
