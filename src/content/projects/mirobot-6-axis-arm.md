---
title: 6-axis robot arm (WLKATA Mirobot)
summary: Modelled and controlled a 6-axis desktop arm in MATLAB with Peter Corke's Robotics Toolbox. My part was the pick-and-place task, restacking three cubes with a suction cup.
category: robotics
order: 2
context: Robotics course (Introduction to Robotics)
team: Team
status: Complete
role: "Pick-and-place task: block positions, inverse kinematics and the joint trajectory"
members:
  - "Safa Umer"
  - "Liu Wei"
  - "Zirel Jed M. Manguiat"
advisors:
  - "Dr. Lotfi Romdhane"
  - "Eng. Nabeel Nasr"
advisorsLabel: "Advised and assisted by"
tech:
  - WLKATA Mirobot
  - MATLAB
  - Robotics Toolbox (Peter Corke)
  - Pneumatic suction cup
stats:
  - value: "6"
    label: "Axes on the arm"
  - value: "23"
    label: "Joint configurations in my pick-and-place path"
  - value: "39 mm"
    label: "Suction cup length added to every target"
  - value: "5 cm"
    label: "Approach height above each block"
cover:
  src: /projects/mirobot-6-axis-arm/pick-and-place-poster.jpg
  video: /projects/mirobot-6-axis-arm/pick-and-place.mp4
  alt: Video of the orange WLKATA Mirobot arm picking up coloured cubes with its suction cup and placing them on the work grid
  caption: Pick-and-place, my part of the project
gallery:
  - src: /projects/mirobot-6-axis-arm/writing-poster.jpg
    video: /projects/mirobot-6-axis-arm/writing.mp4
    alt: Video of the Mirobot arm holding a marker and writing letters on a sheet of paper
    caption: Writing "GB2", done by teammates
  - src: /projects/mirobot-6-axis-arm/team-demo.jpg
    alt: Three team members standing beside the orange Mirobot arm and its coloured cubes, in front of a screen showing the presentation "Kinematic Modelling & Control of the WLKATA Mirobot"
    caption: Our team presenting the project with the Mirobot
---

## What the project was

The goal was to model, simulate and then control the real WLKATA Mirobot, a 6-axis desktop arm, using MATLAB and Peter Corke's Robotics Toolbox. It ran in three phases:

1. **Model:** assign coordinate frames to all six joints and build the Denavit-Hartenberg (DH) table, checked against the real arm.
2. **Simulate:** build the arm in the toolbox, check forward kinematics at the home position and three other poses, and check inverse kinematics lands on the pose we asked for. Then simulate two tasks: pick-and-place, and writing the characters "GB2".
3. **Run it:** send the code to the real arm in the lab, ending with a demo to the course professor.

**My part was the pick-and-place task.**

## The DH model

| Link | θ | d (mm) | a (mm) | α |
| --- | --- | --- | --- | --- |
| 1 | q1 | 127 | 29.69 | −90° |
| 2 | q2 − 90° | 0 | 108 | 0 |
| 3 | q3 | 0 | 20 | −90° |
| 4 | q4 | 168.98 | 0 | +90° |
| 5 | q5 + 90° | 0 | 0 | +90° |
| 6 | q6 | −24.29 | 0 | 0 |

Each link was defined from this table and joined into a `SerialLink` robot. At the zero (home) position, forward kinematics puts the flange at [198.67, 0, 230.71] mm.

## Pick-and-place: the task

Three 20 mm cubes start as a small pyramid and have to end up as an offset stack, moved with a pneumatic suction cup.

| Block | Start (cm) | End (cm) |
| --- | --- | --- |
| Block 02 | (11, 11), on the mat | (12, −10), on the mat |
| Block 03 | (11, 13), on the mat | (12, −12), on the mat |
| Block 01 | (11, 12, 4), on top of the other two | (12, −12, 4), on top of Block 03 |

Block 01 sits on top of the other two, so it has to come off first. It waits at a temporary staging point, (20, 5, 2) cm, while Blocks 02 and 03 are moved, then goes onto its final spot.

## How I planned the motion

- **Targets:** I entered the coordinates of the top centre of each block. The DH model ends at the flange, not the cup, so I added the suction cup's 39 mm length in Z.
- **Inverse kinematics:** each target became a transformation matrix, and `ikine` solved it for joint angles. Each solve used the previous pose's angles as its starting guess, so the arm doesn't jump to a very different solution between moves.
- **Approach points:** every pick and drop has a point 5 cm above the block, so the cup goes straight down and straight up and doesn't knock the stack sideways.
- **Trajectory:** that gave 23 joint configurations. I joined them with `jtraj` (a quintic polynomial, so the motion starts and stops smoothly) and plotted the whole sequence to check it stays within the joint limits before running it on the arm.

## The writing task

My teammates did the second task: writing "G", "B" and "2" with a pen in place of the suction cup. That meant a new link 6 length and offset in the DH table, letter shapes built from ellipse arcs, and the same `ikine` and `jtraj` approach for each stroke. On the real arm they sent the waypoints as straight-line Cartesian moves.

## Result

Both tasks ran on the real arm, with some small position errors that could be reduced with more tuning.
