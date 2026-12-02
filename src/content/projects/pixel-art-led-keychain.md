---
title: "Pocket Pixel: a WiFi-controlled LED pixel-art keychain"
summary: A keychain-sized 8×8 RGB LED display you control from your phone. It makes its own WiFi network and serves a control app for scenes, scrolling text, finger drawing and photo or Minecraft-face import.
category: embedded
order: 3
context: Personal build
team: Personal
status: "Working build; WiFi issue still being debugged"
role: "Solo: planning, parts, soldering, case printing, testing and debugging"
tech:
  - ESP32-C3 SuperMini
  - WS2812B 8×8 matrix
  - Arduino C++ / FastLED
  - Built-in web app (HTML, CSS, JS)
  - TP4056 USB-C charging
  - 3D printing (PETG)
stats:
  - value: "64"
    label: "Individually addressable LEDs"
  - value: "30 fps"
    label: "Animation frame rate (about)"
  - value: "1000 mAh"
    label: "Battery, two cells in parallel"
  - value: "AED 47"
    label: "Total parts cost"
cover:
  src: /projects/pixel-art-led-keychain/keychain-poster.jpg
  video: /projects/pixel-art-led-keychain/keychain.mp4
  audio: false
  alt: Video of the grey 3D-printed keychain hanging from a hook, its 8×8 grid of LEDs lighting up in green and blue
gallery:
  - src: /projects/pixel-art-led-keychain/app-demo-poster.jpg
    video: /projects/pixel-art-led-keychain/app-demo.mp4
    audio: false
    alt: Video switching between the phone control app at 192.168.4.1 and the LED matrix on the bench, which changes scene each time a button is tapped
    caption: The phone app switching scenes on the bench prototype
  - src: /projects/pixel-art-led-keychain/soldering-poster.jpg
    video: /projects/pixel-art-led-keychain/soldering.mp4
    audio: false
    alt: Video of the circuit being soldered and fitted into the printed case on a workbench with a soldering iron, solder and flux
    caption: Soldering the battery pack, charger, switch and microcontroller into the case
---

## What it does

A keychain-sized 8×8 RGB LED display that you control from your phone. The keychain creates its own WiFi network, and opening **192.168.4.1** in any phone browser brings up the control app. There's nothing to install and no internet needed.

From the app you can pick animated scenes, scroll messages, draw pixel art with your finger, load a Minecraft skin's face or a photo, and adjust colour, brightness and speed. Settings are saved on the device, and it runs on a rechargeable battery with USB-C charging.

## Parts

| Part | Role |
| --- | --- |
| ESP32-C3 SuperMini | Microcontroller with built-in WiFi; runs the animations and the web app |
| WS2812B 8×8 RGB matrix (65 mm) | The display: 64 individually addressable LEDs |
| TP4056 USB-C charger with protection | Charges the battery and protects it from over-discharge and short circuits |
| 2 × 3.7 V 500 mAh LiPo in parallel | 1000 mAh of power |
| Mini rocker switch | Main power switch |
| 3D-printed PETG case | Two-part shell and lid with an open pixel grid, printed on a FlashForge AD5M |

Total parts cost was about **AED 47** (around $13).

**Wiring:** both cells connect in parallel to the TP4056's B+/B−. Its OUT+ goes through the rocker switch to the ESP32's 5V pin and the matrix V+. All grounds are shared, and GPIO 3 drives the matrix data line.

## How the code works

Arduino C++ with FastLED, plus the ESP32's WiFi, WebServer and Preferences libraries.

- **Built-in web app:** the whole phone interface lives inside the firmware. Buttons and sliders send small requests, and a request queue stops fast slider movements from flooding the ESP32.
- **Non-blocking loop:** WiFi requests are handled continuously and a new frame is drawn every 33 ms (about 30 fps) without `delay()`, so the app stays responsive.
- **Modes:**
  - Basic: solid, fade, rainbow, plasma, breathing, off.
  - Scenes: sunset, ocean, aurora, forest, lava and party use Perlin noise through colour palettes. Fire is a heat-diffusion simulation, plus candle flicker, starry night and rain.
  - Scrolling text in a custom 5×7 font, with hand-made pixel ❤️ 🐱 🙂 ⭐ and optional rainbow colouring.
  - Draw: an 8×8 touch canvas with pen, eraser, colour picker, fill and stickers.
  - Minecraft skin and photo import: the browser extracts the 8×8 face and blends the hat layer by transparency. Photos are centre-cropped and averaged to 8×8, with a gamma boost so dark colours stay visible.
  - A walking cat sprite with two leg frames and blinking.
- **Smooth colour:** colours are generated in HSV so fades are hue rotations rather than jumps, and breathing follows a sine curve.
- **Saving settings:** mode, colour, brightness, speed, text and drawing go to flash only 2 s after the last change, to reduce flash wear.
- **Power saving:** 80 MHz CPU, Bluetooth off, low WiFi transmit power, LED current capped at 250 mA, and WiFi turns off after 3 minutes with no phone connected. Estimated battery life is about 4–6 hours with WiFi on and 6–8 hours with it off.

Later experimental versions added 15 more animations (a self-playing Snake with flood-fill path-finding, Pong, Game of Life, fireworks and more), 12 animated animals and a phone-synced clock. These were rolled back while tracking down a WiFi issue.

## Problems and fixes

| Problem | Fix |
| --- | --- |
| The latest FastLED wouldn't compile for the ESP32-C3 | Downgraded to FastLED 3.7.8 |
| Uploads failing with "COM port busy / access denied" | A full power cycle: switch off, unplug, wait 10 s |
| Charger showed no lights | Cheap Type-C TP4056 boards lack the resistors USB-C chargers look for; a USB-A to USB-C cable fixed it |
| A kit charger turned out to be a 2S–4S boost charger | Caught before use, since it would have overcharged the 1-cell battery |
| Matrix didn't fit the first printed case | PETG prints pockets undersized, so clearance went from 0.3 to 0.65 mm per side |
| The 13 mm rocker switch didn't fit | Case grew from 17.4 to 21.8 mm thick, with the switch hole split between shell and lid so it drops in from the back |
| Emoji showed as ??? | Added custom pixel versions of four emoji |
| Keychain looked dead after start-up | "Off" was being saved, so the code now ignores Off at power-on |

**WiFi disappearing** had several causes, isolated one at a time:

- The 3-minute auto-off, working as designed.
- A low battery causing brownouts when WiFi starts.
- A start-up crash loop (`rmt(legacy): CONFLICT!`) from FastLED's older LED driver clashing with the newer ESP32 board package. The wireless-update feature was the likely trigger, so it was removed.
- Corrupted saved data in flash, fixed with a one-time "Erase All Flash" upload.
- A minimal WiFi-only test sketch proved the WiFi hardware itself was fine.

**Still open:** as of the last test, WiFi still wasn't coming up with any keychain firmware. The remaining suspect is the FastLED / ESP32 board-package version combination, after an interrupted attempt to downgrade the board package.

## My role

- Planned the project, chose the parts within budget and ordered everything.
- Soldered and wired the full circuit: parallel battery pack, charger, power switch, microcontroller and matrix.
- 3D printed, test-fitted and iterated the case in PETG, then assembled and sealed it.
- Uploaded, tested and debugged every version on real hardware with Serial Monitor logs, test sketches, and charging and battery checks.
- Directed the design and features: which modes, the clock style, the animals and the Minecraft face import.
