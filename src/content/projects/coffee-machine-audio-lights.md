---
title: Coffee machine audio & lights
summary: Wired up the sound and lighting for a coffee machine, using a DFPlayer Mini, an SD card reader and a PCM5122 audio board on an Arduino and a Raspberry Pi.
category: embedded
order: 6
context: Robotics R&D internship, Besomi Electronics and Wakatech
team: Team
status: Complete
role: Audio and lighting integration on microcontrollers, with two teammates
members:
  - "Saurav Gupte"
  - "Malek Zahir"
  - "Zirel Jed M. Manguiat"
advisors:
  - "Eng. Ahmed Elsergany"
  - "Eng. Leen"
  - "Eng. Salem"
advisorsLabel: "Advised and overseen by"
tech:
  - Arduino Uno R3
  - Raspberry Pi / Pi Pico
  - DFPlayer Mini
  - PCM5122 audio board
  - SPI SD card reader
stats:
  - value: "3"
    label: "Audio modules wired in: DFPlayer Mini, SD card reader, PCM5122"
  - value: "2"
    label: "Controllers it ran on: Arduino Uno R3 and Raspberry Pi"
cover:
  src: /projects/coffee-machine-audio-lights/cover.jpg
  alt: Breadboard prototype with an Arduino, an audio module, a speaker and three LEDs wired together
gallery: []
---

## What I built

The audio output and lighting for a coffee machine, built with two teammates.

- Integrated a **DFPlayer Mini**, an **SPI SD card reader** and a **PCM5122 audio board** with the machine's lights.
- Got everything working together on both an **Arduino Uno R3** and a **Raspberry Pi**.
- On the Uno, built the breadboard wiring that connects the speaker and the lights.
- Also tried two **Raspberry Pi Picos** as smaller controllers. My first attempt didn't work, and a teammate later got them running.

## What I learned

- The difference between analog and digital audio.
- From the team: microcontroller connections need to be soldered. Loose connections were one reason the Picos didn't work at first.
