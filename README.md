# RoboShortcut for Microsoft MakeCode micro:bit

Shortcut-first robotics extension inspired by the workflow of classroom robotics extensions.

## Quick start

1. Import this extension into a MakeCode micro:bit project.
2. Use **Setup** to set the motor speed or custom motor pins if your wiring differs.
3. Use **Quick Move** for `forward`, `backward`, turns, pivots, stop, and timed movement.
4. Use **Sensors** for the configured ultrasonic sensor.
5. Use **Custom** when you need direct motor control.

## Default motor mapping

The defaults follow the mapping visible in the supplied RoboticWorkshop source:
- A: P1 / P2
- B: P8 / P13
- C: P14 / P15
- D: P16 / P0

RoboShortcut defaults to a common left/right setup:
- Left: B (P8 / P13)
- Right: A (P1 / P2)

Change the pins with `custom motor pins...` when your robot is wired differently.

## Important

This is an independent implementation. It does not include the original RoboticWorkshop source code. Hardware behavior depends on the motor driver and wiring used by your robot.
