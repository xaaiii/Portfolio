---
title: Sound-reactive glowing flower
summary: A flower that slowly blooms into a warm glow when someone sings to it and fades when they stop. A XIAO ESP32S3, a microphone and fairy lights, all battery-powered inside a 200 mm 3D-printed base.
category: embedded
order: 1
context: Personal build
team: Personal
status: Complete
role: "Solo: concept, electronics, testing, firmware tuning, fabrication"
tech:
  - Seeed XIAO ESP32S3
  - DFRobot analog sound sensor (DFR0034)
  - Arduino C++
  - PWM + gamma-corrected dimming
  - LiPo power and USB-C charging
  - 3D printing (FlashForge Adventurer 5M)
stats:
  - value: "200 mm"
    label: "Diameter of the 3D-printed base"
  - value: "50 ms"
    label: "Of sustained sound before it starts to bloom"
  - value: "8 s"
    label: "From full glow to off"
  - value: "30 ms"
    label: "Each loop of the firmware"
cover:
  src: /projects/sound-reactive-flower/glow-poster.jpg
  video: /projects/sound-reactive-flower/glow.mp4
  alt: Video of the orange flower on its white 3D-printed base, its centre and stem lighting up and dimming in time with music playing nearby
gallery: []
---

## What it does

A flower that blooms into a warm glow when someone sings to it, inspired by the scene in *Tangled* where the flower lights up during a song.

- **Sound mode:** a microphone listens for sustained sound. Short noises like claps are ignored. Singing makes the light rise gradually, shimmer while the singing continues, and fade out over a few seconds afterwards.
- **Always-on mode:** a side switch makes the flower bloom up and stay lit, like a night light.
- **Self-contained:** a rechargeable LiPo battery, an on/off switch and USB-C charging, all hidden inside the base.

## Parts

| Part | Role |
| --- | --- |
| Seeed XIAO ESP32S3 | Reads the mic, runs the light effect, charges the battery over USB-C |
| DFRobot Analog Sound Sensor V2.2 | Microphone, powered from 3.3 V to stay within the ADC range |
| Warm white fairy lights | LEDs in parallel on enamelled copper wire, threaded up the stem |
| 902035 LiPo, 3.7 V | Power, soldered to the XIAO's BAT+ / BAT− pads |
| Two slide switches | On/off (in series with the battery) and mode (GPIO with internal pull-up) |

I checked the sound sensor on an Elegoo Uno R3 first. An ESP32-C3 board was tried before the XIAO and dropped when its USB stopped enumerating.

## How the code works

The firmware (Arduino, ESP32 core 3.x) runs a loop about every 30 ms and turns the raw microphone signal into a glow level from 0 to 255.

1. **Measure loudness.** The mic outputs the sound wave itself, not a volume, so for 30 ms the code keeps the highest and lowest ADC reading. Loudness is the gap between them (peak-to-peak).
2. **Detect singing, not noise.** A counter adds time while loudness is above the threshold and drains twice as fast below it. The flower only counts as "being sung to" once the counter passes 50 ms, so a clap is too short to get there.
3. **Bloom and fade.** While singing the glow rises; in silence it fades, taking about 8 s from full to off. Both are scaled by the real time since the last loop, so the speed holds even if the loop slows down.
4. **Shimmer.** The output is multiplied by a slow sine wave between 0.88 and 1.0, so the light breathes instead of looking like a flat LED.
5. **Gamma correction.** The PWM value is brightness squared over 255, so the fade looks even to the eye. A 5 kHz, 8-bit PWM on D0 drives the lights.

## The 3D-printed base

Two parts that print without supports on a 220 mm bed:

- **Shell:** 200 mm across, 35 mm tall, 3 mm walls, printed upside down. It has a 10.3 mm stem hole with a 15 mm sleeve, a 3 × 3 grid of 2.5 mm mic holes with the sensor glued underneath, two slots for the slide switches, a 13 × 8 mm USB-C slot for charging and code updates, and four posts for M3 screws.
- **Bottom plate:** 3 mm thick with countersunk M3 holes, a frame for the battery and rails that line the XIAO's USB-C port up with the slot.

## Problems and fixes

Most of the debugging came down to measuring instead of guessing: Serial Plotter traces, multimeter readings, and isolating one part at a time.

| Problem | Cause | Fix |
| --- | --- | --- |
| ESP32-C3 not seen by Windows, even in boot mode with a known-good cable | Damaged USB data path on the board | Switched to a XIAO ESP32S3 |
| Light stuck at full brightness | Room noise read 40–170, above the singing threshold | Read the noise floor in Serial Plotter and raised the threshold above it (to 200) |
| Fairy lights stopped lighting; D0 read 1.71 V under load, 3.3 V unloaded | A parallel LED string can draw more than a GPIO's 20–40 mA | Worked again after reconnecting; a logic-level MOSFET (AO3400) is the long-term fix |
| On battery, the light stayed on about 2 minutes after the sound stopped | With no USB host, each `Serial.print` waited for a timeout and slowed the loop | `Serial.setTxTimeoutMs(0)`, and rise/fade scaled by real elapsed time |
| Mode switch wire on D3 sat too close to the battery pads | Layout | Moved it to D4 |
| Three wires needed ground, but the XIAO has one GND pin | Pinout | A soldered ground joint with one lead to GND |

**Still open:** on battery, the lights' current can dip the 3.3 V rail that also powers the mic, which the code could hear as sound. The planned fix is the MOSFET with the lights powered from the battery side, plus a 220–470 µF capacitor across 3V3 and GND near the sensor.

## My role

I took the project from idea to a working, battery-powered piece:

- **Concept and requirements:** the sing-to-glow behaviour, the two modes and the base spec.
- **Electronics:** chose the parts, wired and soldered the full circuit (battery and switches to the XIAO's underside pads, the ground joint), and threaded the fairy lights through the stem.
- **Testing:** checked the sensor on an Uno, then measured pin and battery voltages with a multimeter to track down the faults above.
- **Firmware tuning:** used the Serial Plotter to set the threshold, bloom speed and fade speed until the effect felt right.
- **Fabrication:** printed the shell and plate on my FlashForge Adventurer 5M and assembled everything into the base.
