---
title: Digital luggage scale
summary: A handheld luggage scale with a strain-gauged aluminium load cell, a custom amplifier and filter circuit, and Arduino calibration. It reads up to 10 kg within 241 g, and won Best Design.
category: embedded
order: 5
context: MCE 313L Engineering Measurements
team: Team
status: Complete, won Best Design
role: ""
members:
  - "Saurav Gupte"
  - "Abdullah Saifullah"
  - "Zirel Jed M. Manguiat"
advisors:
  - "Eng. Ahmed Elsergany"
tech:
  - Strain gauge (quarter Wheatstone bridge)
  - INA122P instrumentation amplifier
  - Arduino Uno
  - Aluminium 6061 load cell
  - ANSYS
  - MATLAB
  - 3D printing
stats:
  - value: "10 kg"
    label: "Measuring range"
  - value: "240.6 g"
    label: "Worst-case error, inside the 250 g target"
  - value: "611"
    label: "Amplifier gain (about)"
  - value: "128 g"
    label: "Weight of the whole scale"
cover:
  src: /projects/digital-scale/cover.jpg
  alt: The finished luggage scale, with its 3D-printed handle, aluminium load cell, breadboard circuit and Arduino
gallery:
  - src: /projects/digital-scale/weighing-a-bag.jpg
    alt: The scale held up by its handle, weighing a backpack hung from the hook
  - src: /projects/digital-scale/cad-assembly.jpg
    alt: CAD assembly of the scale, with the handle, load cell beam, holder and carabiner hook
  - src: /projects/digital-scale/strain-gauge.jpg
    alt: Close-up of the foil strain gauge bonded to the aluminium beam
  - src: /projects/digital-scale/circuit.jpg
    alt: The amplifier and filter circuit on a breadboard, connected to the Arduino and the strain gauge
  - src: /projects/digital-scale/strain-analysis.jpg
    alt: ANSYS simulation of strain along the load cell beam
  - src: /projects/digital-scale/calibration-curve.jpg
    alt: Experimental calibration curve of weight against output voltage
  - src: /projects/digital-scale/team.jpg
    alt: The three team members in the lab, gathered around a desk with a laptop, a monitor and the scale circuit
    caption: Our team in the lab
---

## What we built

A handheld digital luggage scale that measures up to **10 kg**. A bag hangs from a hook on an aluminium beam, the beam bends, and the electronics turn that tiny bend into a weight. It won **Best Design**.

**Mechanical:**
- A custom-machined **Aluminium 6061 load cell** working as a cantilever beam.
- 3D-printed handle and holder, with a stainless steel carabiner hook.
- Total weight: **128 g**.

**Measurement chain:**
1. A foil **strain gauge** bonded near the point of maximum strain, in a **quarter Wheatstone bridge**.
2. An **INA122P instrumentation amplifier** with a gain of about 611.
3. A **33.86 Hz RC low-pass filter**, plus a **20-point moving average** in software, to remove noise.
4. An **Arduino Uno** with a two-point linear calibration that displays the weight.

The beam's size was chosen by simulating different configurations in MATLAB and checking strain and stress in ANSYS. That way it bends enough to measure but stays well within safe stress.

## Results

| | |
| --- | --- |
| Range | 0–10 kg |
| Worst-case error (5 kg test) | 240.6 g, inside the 250 g resolution target |
| Repeatability (std. dev.) | 183 g |
| Sensitivity | 0.232 kg/V |
| Scale weight | 128 g |

## Challenges we solved

- **A tiny, noisy signal.** A single strain gauge outputs microvolts, and touching a wire was enough to shift the reading. Gain, hardware filtering, software averaging and soldered strain-gauge leads made the output stable.
- **Circuits that worked on paper but not on the bench.** Some days the same circuit would stop working. We learned that connection quality, shielding and component placement matter as much as the diagram.
- **Heat drift.** The 5 V excitation heats the gauge, and a quarter bridge has nothing to cancel that out, so the zero point drifts. We recalibrated before each set of trials. The next version would use a half or full bridge for temperature compensation.
