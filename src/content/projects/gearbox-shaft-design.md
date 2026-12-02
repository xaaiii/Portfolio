---
title: Gearbox shaft design
summary: Sized the pinion and driven shafts of a gearbox against static and fatigue failure in MATLAB, then validated the results by hand and with a shaft generator.
category: design
order: 1
context: MCE323 Mechanical Design course project
team: Team
status: Complete
role: "Stress-concentration factors (Kt, Kts): collected the chart data, fitted the equations and wrote the MATLAB code"
tech:
  - MATLAB
  - Fatigue analysis
  - Stress concentration (Kt, Kts, Kf, Kfs)
  - Shaft generator
stats:
  - value: "134 g"
    label: "Weight saved on the pinion shaft"
  - value: "23.44 mm"
    label: "Pinion shaft primary diameter"
  - value: "102.4 MPa"
    label: "Torsional stress in the shaft generator check"
cover:
  src: /projects/gearbox-shaft-design/cover.jpg
  alt: CAD render of the pinion shaft with its helical gear teeth
gallery:
  - src: /projects/gearbox-shaft-design/driven-shaft.jpg
    alt: CAD render of the driven shaft with its large spur gear
  - src: /projects/gearbox-shaft-design/kt-curve-fits.jpg
    alt: Polynomial curve fits of the stress-concentration factor against fillet radius ratio
  - src: /projects/gearbox-shaft-design/diameter-optimisation.jpg
    alt: MATLAB plots of shaft mass against diameter used to pick the optimum size
---

## What we built

A course project to design the two shafts of a gearbox: the pinion shaft and the driven shaft. The team worked from the loading on the motor to the gear forces, then sized each shaft so it survives both static loading and fatigue.

The workflow:

1. **Data collection:** read the stress-concentration factors **Kt** and **Kts** off the standard charts by digitising them into data points.
2. **Finding equations:** fitted polynomial curves to that data so the factors could be calculated for any fillet radius.
3. **MATLAB code:** turned the fits into code, then computed the fatigue factors **Kf = 1 + q(Kt − 1)** and **Kfs = 1 + qs(Kts − 1)** from notch sensitivity.
4. **Stresses and safety factors:** combined the bending, axial and torsional stresses and checked both the fatigue and the static factors of safety.
5. **Optimisation:** swept the shaft diameters to find the lightest design that still met the safety factors.

## Results

| Shaft | Primary Ø (mm) | Secondary Ø (mm) | Fillet radius (mm) | Weight saved (g) |
| --- | --- | --- | --- | --- |
| Pinion | 23.44 | 21.50 | 0.968 | 134 |
| Driven | 41.66 | 41.65 | 0.006 | 1.5 |

## Validation

- Checked the factors of safety with full manual calculations.
- Rebuilt the final shaft in a shaft generator, which reported a bending stress of **67.9 MPa**, an axial stress of **26.5 MPa** and a torsional stress of **102.4 MPa**.

## My role

I handled the stress-concentration steps: data collection for Kt and Kts, fitting the equations and the MATLAB code.
