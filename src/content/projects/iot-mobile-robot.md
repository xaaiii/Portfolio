---
title: IoT mobile robot
summary: A differential-drive robot driven from an Arduino Cloud dashboard on a computer or phone. It streams temperature and distance back, and refuses to drive into obstacles.
category: robotics
order: 4
context: MCE 466L Introduction to Mechatronics Lab, Fall 2026
team: Team
status: Complete
role: "Built, wired and programmed the robot with one teammate"
members:
  - "Khaled Alhadrami"
  - "Zirel Jed M. Manguiat"
advisors:
  - "Dr. Mohammed Jaradat"
  - "Eng. Ammar Keiftaro"
  - "TA Zakaria"
  - "TA Rahnas"
advisorsLabel: "Supported by"
tech:
  - Arduino UNO R4 WiFi
  - Arduino Cloud
  - TB6612FNG motor driver
  - HC-SR04 ultrasonic sensor
  - TMP36 temperature sensor
  - C++
stats:
  - value: "30 cm"
    label: "Closer than this, it refuses to drive forward"
  - value: "10"
    label: "Distance readings per second"
  - value: "6 V"
    label: "From a 4×AA pack, no computer needed"
cover:
  src: /projects/iot-mobile-robot/cover.jpg
  alt: The mobile robot from above, an Arduino and breadboard on a black chassis with two yellow wheels
gallery:
  - src: /projects/iot-mobile-robot/side.jpg
    alt: The robot from the front at floor level, with the ultrasonic sensor and wiring visible
  - src: /projects/iot-mobile-robot/dashboard.jpg
    alt: The Arduino Cloud dashboard with distance, temperature, an obstacle LED, a temperature chart, drive buttons and a messenger
  - src: /projects/iot-mobile-robot/wiring.jpg
    alt: Wiring diagram of the Arduino, motor driver, two gearmotors, sensors, switch and battery pack
  - src: /projects/iot-mobile-robot/schematic.jpg
    alt: Circuit schematic of the robot showing every pin connection
  - src: /projects/iot-mobile-robot/flowchart.jpg
    alt: Flowchart of the main loop, from reading sensors and checking switches to stopping for obstacles
---

## What we built

A two-wheeled differential-drive robot you control over the internet. An **Arduino UNO R4 WiFi** links it to an **Arduino Cloud** dashboard that runs on a computer or, through the Arduino IoT Remote app, on a phone.

- **Drive it** with four arrow-style buttons, or by typing **F, B, L or R** into the dashboard's messenger for a timed move.
- **Watch it:** the dashboard shows room temperature, distance to whatever is ahead, a live temperature chart and an obstacle LED.
- **It protects itself:** if something is closer than **30 cm**, it won't drive forward, but it can still reverse and turn away.
- **Two-key safety:** the motors only run when both a physical switch on the robot and the dashboard switch are on, so the robot can be stopped even without a cloud connection.

## Hardware

- **Arduino UNO R4 WiFi:** the brain, with an ESP32-S3 module for Wi-Fi.
- **TB6612FNG dual H-bridge driver:** controls the speed (PWM) and direction of the two DC gearmotors.
- **Ball caster at the front** for balance.
- **HC-SR04 ultrasonic sensor** for distance, and a **TMP36** for temperature.
- **4×AA pack (about 6 V)** into the barrel jack, so it runs without a computer. Motors draw from VIN, while the sensors and driver logic use the regulated 5 V.

## How the code works

The code has two halves.

1. **The automatic part** runs constantly in the main loop. It reads the sensors, updates the dashboard and enforces the safety rules.
2. **The remote-control part** lives in the cloud callbacks, which run whenever a button is pressed or a message arrives.

A few details that made it work well:

- **No `delay()` anywhere.** Every task runs on its own `millis()` timer (temperature every 1 s, distance 10 times a second), so the board never stops talking to the cloud. Timed messenger moves set an end time and the loop stops the robot when it passes.
- **Temperature-corrected distance.** The speed of sound comes from the measured temperature, *v = 331.3 + 0.606·T* m/s, so one sensor reading improves the other.
- **Every motion is just two wheel speeds:**
  - forward: +200 / +200
  - backward: −200 / −200
  - turn on the spot: opposite signs
  - stop: 0 / 0
- **Cloud variables tuned per job.** The controls update on change, so a press goes out immediately. Temperature updates every second and distance every 0.5 s, keeping data fresh without flooding the link.

## What we learned

- One sensor reading can serve two jobs: the distance is shown to the operator and also decides whether the robot may keep driving forward.
- Timing moves with `millis()` lets the Arduino keep checking for obstacles and taking commands while a move is in progress.
