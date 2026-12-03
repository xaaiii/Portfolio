---
title: Sumo robot, Best Mechanical Design
summary: A 3 kg sumo robot with a 3D-printed chassis, an aluminium front wedge and 44 kg·cm gear motors. It won Best Mechanical Design at the Dubai Techbots League SumoX-26.
category: robotics
order: 1
context: Dubai Techbots League SumoX-26 (Team Hiro, T020)
team: Team
status: Competed, won Best Mechanical Design
role: ""
members:
  - "Abdullah Saifullah"
  - "Kasih Khairi"
  - "Zirel Jed M. Manguiat"
advisors:
  - "Eng. Wasim"
tech:
  - Arduino UNO Q
  - Cytron SmartDriveDuo-30 (MDDS30)
  - Symtec Q gear motors
  - Autodesk Inventor
  - 3D printing
  - 3S LiPo
stats:
  - value: "3 kg"
    label: "Weight class"
  - value: "44 kg·cm"
    label: "Torque of each gear motor"
  - value: "98 A"
    label: "Stall current per motor (about)"
  - value: "4 h"
    label: "To reprint the chassis the day before"
cover:
  src: /projects/sumo-robot/cover.jpg
  alt: Team Hiro on stage at the Dubai Techbots League SumoX-26, holding their medals, the Best Mechanical Design trophy and the grey sumo robot
gallery:
  - src: /projects/sumo-robot/workbench.jpg
    alt: The workbench mid-build, with the grey 3D-printed chassis halves, motor driver, buck converters, wiring and a multimeter
---

## The result

Our team, **Team Hiro**, competed in the **Dubai Techbots League SumoX-26** in the 3 kg class and won the **Best Mechanical Design** award.

## What we built

A 3 kg sumo robot built around a **custom 3D-printed chassis** designed in Autodesk Inventor, with an **aluminium front wedge** for getting under opponents.

- **Drive:** two Symtec Q gear motors (44 kg·cm, 1450 rpm, 9.28:1 gearbox) on JSumo 5230 silicone wheels, in a two-wheel, wheel-centred layout.
- **Power:** a 3S 2200 mAh LiPo through a 200 A Flipsky anti-spark switch, with a Cytron SmartDriveDuo-30 motor driver.
- **Brains:** an Arduino UNO Q running our own control software as a state machine.
- **Sensing:** five distance sensors cover the front, front corners and sides to find and track the opponent. Four line sensors detect the white ring edge and trigger a reverse-and-turn so the robot stays in the ring.
- **Behaviour:** after the start switch, a 5-second countdown with an LED follows the competition rules. The robot then searches for the opponent and, once it has front contact, pushes with escalating power.

The chassis had to be light, strong and manufacturable, with every part fitting under the 3 kg limit and inside the 20 × 20 cm size limit. Steel ballast blocks brought the robot up to weight.

## Challenges we solved

- **Huge motors, tight box.** The motors were too large to sit side by side within the 20 × 20 cm limit, so we used a two-wheel, wheel-centred layout to keep the robot symmetric.
- **Shafts that didn't fit the wheels.** The motors have 10 mm D-shaped shafts, but the wheels had a bore of about 6 mm. With the manufacturing lab, the wheel bores were cut out to the exact D profile on a **wire EDM** machine.
- **About 98 A of stall current per motor.** We sized the whole power path for the worst case. We tested two motor drivers (BTS7960 and MDDS30) and picked the MDDS30. We also used a 200 A anti-spark switch, because a normal switch would burn out.
- **5 V sensors, 3.3 V board.** The distance sensors read best at 5 V, but the UNO Q's inputs only take 3.3 V. A buck converter powers the sensors at 5 V, and a **logic level shifter** brings their signals down to 3.3 V.
- **A broken chassis the day before.** The robot was found dropped and its chassis destroyed the morning before the event. We reprinted the chassis on a FlashForge AD5M in about **4 hours** and moved every sensor, motor and wire across in time.
- **Still open:** the motors' gears could slip out of place and stall, which happened during the competition. Spare motors let us swap the affected ones.

## What we learned

A part's specs only tell part of the story. Size, shaft, weight, current draw and reliability all have to be checked against the rest of the design before committing. Test every subsystem on the bench rather than trusting the datasheet. Wedge geometry, weight distribution and traction matter as much as raw power. And keep spare parts and a quick way to rebuild.
