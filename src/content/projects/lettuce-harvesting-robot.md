---
title: Agrobot, a greenhouse lettuce-harvesting robot
summary: Senior design project for a robot that straddles a lettuce bed, positions a gripper over each head with four overhead cables, holds it and cuts the stem with a snare. Design phase complete; being built now.
category: robotics
featured: true
order: 1
context: Senior design project (MCE 490/491) + undergraduate research grant proposal
team: Team
status: In progress. Design and analysis done (MCE 490), prototype being built (MCE 491)
role: "Researched the cable-driven positioning mechanism"
members:
  - "Zirel Jed M. Manguiat"
  - "Khaled Alhadrami"
  - "Rand Abo Esmail"
advisors:
  - "Dr. Mohammed Jaradat"
tech:
  - Cable-driven parallel robot
  - Autodesk Inventor
  - MATLAB
  - FEA
  - Rack and pinion
  - NEMA 23 steppers
  - 2020 aluminium extrusion
  - 3D printing (PETG-CF, TPU)
stats:
  - value: "441"
    label: "Workspace positions checked, all 4 cables in tension"
  - value: "60.8 N"
    label: "Peak cable tension"
  - value: "0.352 mm"
    label: "Maximum frame deflection (FEA)"
  - value: "29.6°"
    label: "Tip-over angle"
cover:
  src: /projects/lettuce-harvesting-robot/render.jpg
  alt: Inventor render of Agrobot, an aluminium frame on four wheels with yellow cables from four corner pulleys holding a carriage, an orange rack on the vertical mast and a blue-fingered gripper below
gallery:
  - src: /projects/lettuce-harvesting-robot/assembly-3d.jpg
    alt: Isometric CAD view of the full Agrobot assembly with its wheels, battery and electronics enclosures, overhead cables and gripper
  - src: /projects/lettuce-harvesting-robot/drawing-dimensions.jpg
    alt: Overall dimensions drawing of Agrobot with front, side and isometric views, 976 by 976 by 1069 millimetres overall on a 600 millimetre frame
  - src: /projects/lettuce-harvesting-robot/concept-workspace.jpg
    alt: The selected concept, a wheeled frame, beside a plot of the carriage's reach over the bed with the tool-tip reach of the vertical axis
  - src: /projects/lettuce-harvesting-robot/cable-forces.jpg
    alt: Force diagram of the carriage held by four cables, with its weight and an external force
  - src: /projects/lettuce-harvesting-robot/cable-tension-map.jpg
    alt: Colour map of the worst-case cable tension across the 400 by 400 millimetre workspace, with the carriage 80 millimetres below the pulleys
  - src: /projects/lettuce-harvesting-robot/gripper-concept.jpg
    alt: CAD of the claw-style gripper concept and a sketch of it closing around a lettuce head
  - src: /projects/lettuce-harvesting-robot/frame-fea.jpg
    alt: Finite element result for the aluminium frame, with a maximum displacement of 0.352 millimetres
  - src: /projects/lettuce-harvesting-robot/tool-tip-stiffness.jpg
    alt: Plot of tool-tip movement against side force, comparing the hand model with the numerical model at the centre and at the worst position
---

## The problem

Harvesting greenhouse lettuce means finding each mature head, supporting it while the stem is cut and lifting it without bruising the outer leaves. Agrobot is a lab-scale robot designed to do that for greenhouses in the UAE, which imports most of its fresh produce.

## How it works

1. **Drive along the bed.** An operator drives a **differential-drive base** that straddles the growing bed, like a tractor over a crop row.
2. **Position over the plant.** Four overhead **cables**, each on its own winch, pull a carriage across a **400 × 400 mm** workspace until it sits over the chosen lettuce.
3. **Reach down.** A **rack-and-pinion** axis lowers a soft, webbed gripper to stem height, so the cables stay above the leaves.
4. **Hold, then cut.** The gripper holds the head first, then a **snare** closes and cuts the stem. The cutting force goes through the lettuce instead of the swinging cables.

## What the design phase showed

The team picked the concept with a House of Quality and weighted comparisons, then checked it with hand calculations, MATLAB simulations and FEA.

| | |
| --- | --- |
| Cables stay tight everywhere | All 4 cables in tension at all 441 positions under 17 load cases, with the carriage 80 mm below the pulleys |
| Peak cable tension | 60.8 N, used to size the cables, winches and frame |
| Frame deflection (FEA) | 0.352 mm maximum |
| Tip-over angle | 29.6°, well past a 5° greenhouse slope |
| Wheel slip safety factor | 1.74 |
| Tool-tip compliance | 10.5–14.0 mm per newton of side force |
| Mass and cost (estimated) | 40.5 kg, about AED 10,200 |

**What's still open:** the robot is heavier than the 20 kg target, about AED 200 over budget, and wider than the 0.6 m frame once the external wheels are counted. The 256 Wh battery would need an average draw of 32 W or less to run a full 8 hours, which the four winch motors may exceed.

## My role

I researched the **cable mechanism**: how cable-driven robots position a tool, and how to keep a cable carriage controllable and above the crop. That research fed into the team's decision to keep the cables overhead for x–y positioning and add a separate vertical axis to reach the stem.

## What's next (MCE 491)

The team is building the prototype now:
- Fabricate the mobile base and check its size, weight and driving.
- Install and calibrate the cables, then measure positioning error and settling time across the bed.
- Run cutting trials to check that the gripper holds the head and the snare cuts the stem.
- Run a **50-head harvest trial**, recording success, crop damage and cycle time.
