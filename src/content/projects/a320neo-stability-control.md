---
title: A320neo stability & control analysis
summary: Modelled an A320neo in CAD, analysed its longitudinal and directional stability in MATLAB, and resized the horizontal tail from 27 m² to 14.7 m².
category: design
order: 2
context: ASE415 Aircraft Stability and Control
team: Team
status: Complete
role: ""
members:
  - "Michel"
  - "Raghad"
  - "Zirel Jed M. Manguiat"
tech:
  - CAD modelling
  - MATLAB
  - Longitudinal stability
  - Directional stability
  - 3D printing
stats:
  - value: "14.7 m²"
    label: "Horizontal tail area after resizing, down from 27 m²"
  - value: "5.09%"
    label: "Static margin (MAC), down from 36.03%"
  - value: "17.88 m"
    label: "Centre of gravity from the nose"
cover:
  src: /projects/a320neo-stability-control/cover.jpg
  alt: CAD model of the A320neo with the wing and tail surfaces highlighted in red
gallery:
  - src: /projects/a320neo-stability-control/cad-comparison.jpg
    alt: Two CAD versions of the aircraft side by side, before and after resizing the tail
  - src: /projects/a320neo-stability-control/pitching-moment.jpg
    alt: MATLAB plot of pitching-moment coefficient against angle of attack, split into wing, fuselage and tail contributions
  - src: /projects/a320neo-stability-control/cg-model.jpg
    alt: Side view of the aircraft model marking the centre of gravity
  - src: /projects/a320neo-stability-control/printed-model.jpg
    alt: Black 3D-printed model of the aircraft
---

## What I built

A stability and control study of the Airbus A320neo:

- **CAD model** of the aircraft, built from its published dimensions, with the wing and tail airfoils sketched from section profiles.
- **Longitudinal stability** in MATLAB: the wing, fuselage and tail contributions to the pitching moment, plotted against angle of attack.
- **Directional stability** in MATLAB: the yawing-moment contributions of the wing-fuselage and vertical tail, plotted against sideslip angle.
- **A 3D-printed version** of the aircraft.

## Tail resizing

| | Original | Resized |
| --- | --- | --- |
| Horizontal tail area | 27 m² | 14.7 m² |
| Static margin | 36.03% MAC | 5.09% MAC |

With the smaller tail, the centre of gravity sits **17.88 m** from the nose and the stick-fixed neutral point **17.653 m** from the nose.
