//% weight=100 color=#3CB371 icon="\uf1b9" block="RoboShortcut" groups='["Quick Move", "Custom", "Sensors", "RGB LED", "Color", "Joystick", "Setup"]'

enum MotorSide {
    //% block="left"
    Left = 0,
    //% block="right"
    Right = 1
}

enum MoveDirection {
    //% block="forward"
    Forward = 0,
    //% block="backward"
    Backward = 1
}

enum TurnDirection {
    //% block="left"
    Left = 0,
    //% block="right"
    Right = 1
}

enum DistanceUnit {
    //% block="cm"
    Centimeters = 0,
    //% block="inches"
    Inches = 1
}

enum RgbColor {
    //% block="off"
    Off = 0x000000,
    //% block="red"
    Red = 0xFF0000,
    //% block="orange"
    Orange = 0xFFA500,
    //% block="yellow"
    Yellow = 0xFFFF00,
    //% block="green"
    Green = 0x00FF00,
    //% block="blue"
    Blue = 0x0000FF,
    //% block="purple"
    Purple = 0x800080,
    //% block="white"
    White = 0xFFFFFF
}

namespace RoboShortcut {
    // Default RoboticWorkshop-compatible mapping:
    // A = P1/P2, B = P8/P13, C = P14/P15, D = P16/P0.
    let leftSpeedPin: AnalogPin = AnalogPin.P8
    let leftDirPin: DigitalPin = DigitalPin.P13
    let rightSpeedPin: AnalogPin = AnalogPin.P1
    let rightDirPin: DigitalPin = DigitalPin.P2

    let leftSpeed = 80
    let rightSpeed = 80
    let leftInvert = false
    let rightInvert = false

    let ultrasonicTrig: DigitalPin = DigitalPin.P14
    let ultrasonicEcho: DigitalPin = DigitalPin.P15
    let ultrasonicMaxCm = 400

    let rgbPin: DigitalPin = DigitalPin.P16
    let rgbBrightness = 100

    function clamp(v: number, lo: number, hi: number): number {
        if (v < lo) return lo
        if (v > hi) return hi
        return v
    }

    function writeMotor(speedPin: AnalogPin, dirPin: DigitalPin, speed: number, forward: boolean, invert: boolean): void {
        let direction = forward
        if (invert) direction = !direction
        pins.analogWritePin(speedPin, Math.map(clamp(speed, 0, 100), 0, 100, 0, 1023))
        pins.digitalWritePin(dirPin, direction ? 1 : 0)
    }

    function drive(left: number, right: number, leftForward: boolean, rightForward: boolean): void {
        writeMotor(leftSpeedPin, leftDirPin, left, leftForward, leftInvert)
        writeMotor(rightSpeedPin, rightDirPin, right, rightForward, rightInvert)
    }

    //% block="robot move forward"
    //% group="Quick Move"
    //% weight=100
    export function forward(): void {
        drive(leftSpeed, rightSpeed, true, true)
    }

    //% block="robot move backward"
    //% group="Quick Move"
    //% weight=99
    export function backward(): void {
        drive(leftSpeed, rightSpeed, false, false)
    }

    //% block="robot turn left"
    //% group="Quick Move"
    //% weight=98
    export function turnLeft(): void {
        drive(0, rightSpeed, true, true)
    }

    //% block="robot turn right"
    //% group="Quick Move"
    //% weight=97
    export function turnRight(): void {
        drive(leftSpeed, 0, true, true)
    }

    //% block="robot pivot left"
    //% group="Quick Move"
    //% weight=96
    export function pivotLeft(): void {
        drive(leftSpeed, rightSpeed, false, true)
    }

    //% block="robot pivot right"
    //% group="Quick Move"
    //% weight=95
    export function pivotRight(): void {
        drive(leftSpeed, rightSpeed, true, false)
    }

    //% block="robot stop"
    //% group="Quick Move"
    //% weight=94
    export function stop(): void {
        pins.analogWritePin(leftSpeedPin, 0)
        pins.analogWritePin(rightSpeedPin, 0)
    }

    //% block="robot forward speed %speed"
    //% speed.min=0 speed.max=100
    //% group="Quick Move"
    //% weight=93
    export function forwardSpeed(speed: number): void {
        drive(speed, speed, true, true)
    }

    //% block="robot backward speed %speed"
    //% speed.min=0 speed.max=100
    //% group="Quick Move"
    //% weight=92
    export function backwardSpeed(speed: number): void {
        drive(speed, speed, false, false)
    }

    //% block="robot move %direction speed %speed for %milliseconds ms"
    //% speed.min=0 speed.max=100
    //% milliseconds.min=0 milliseconds.max=60000
    //% group="Quick Move"
    //% weight=91
    export function moveFor(direction: MoveDirection, speed: number, milliseconds: number): void {
        if (direction == MoveDirection.Forward) forwardSpeed(speed)
        else backwardSpeed(speed)
        basic.pause(milliseconds)
        stop()
    }

    //% block="robot turn %direction speed %speed for %milliseconds ms"
    //% speed.min=0 speed.max=100
    //% milliseconds.min=0 milliseconds.max=60000
    //% group="Quick Move"
    //% weight=90
    export function turnFor(direction: TurnDirection, speed: number, milliseconds: number): void {
        if (direction == TurnDirection.Left) {
            drive(0, speed, true, true)
        } else {
            drive(speed, 0, true, true)
        }
        basic.pause(milliseconds)
        stop()
    }

    //% block="set robot speed %speed"
    //% speed.min=0 speed.max=100
    //% group="Setup"
    //% weight=80
    export function setSpeed(speed: number): void {
        leftSpeed = clamp(speed, 0, 100)
        rightSpeed = clamp(speed, 0, 100)
    }

    //% block="set left speed %speed right speed %rightSpeed"
    //% speed.min=0 speed.max=100
    //% rightSpeed.min=0 rightSpeed.max=100
    //% group="Setup"
    //% weight=79
    export function setMotorSpeeds(speed: number, rightSpeed: number): void {
        leftSpeed = clamp(speed, 0, 100)
        rightSpeed = clamp(rightSpeed, 0, 100)
    }

    //% block="invert left motor %invert"
    //% group="Setup"
    //% weight=78
    export function invertLeft(invert: boolean): void {
        leftInvert = invert
    }

    //% block="invert right motor %invert"
    //% group="Setup"
    //% weight=77
    export function invertRight(invert: boolean): void {
        rightInvert = invert
    }

    //% block="custom motor %side speed %speed direction %forward"
    //% speed.min=0 speed.max=100
    //% group="Custom"
    //% weight=70
    export function customMotor(side: MotorSide, speed: number, forward: boolean): void {
        if (side == MotorSide.Left) writeMotor(leftSpeedPin, leftDirPin, speed, forward, leftInvert)
        else writeMotor(rightSpeedPin, rightDirPin, speed, forward, rightInvert)
    }

    //% block="custom motor pins left speed %leftSpeedPin left direction %leftDirPin right speed %rightSpeedPin right direction %rightDirPin"
    //% group="Custom"
    //% weight=69
    export function setMotorPins(leftSpeedPin: AnalogPin, leftDirPin: DigitalPin, rightSpeedPin: AnalogPin, rightDirPin: DigitalPin): void {
        RoboShortcut.leftSpeedPin = leftSpeedPin
        RoboShortcut.leftDirPin = leftDirPin
        RoboShortcut.rightSpeedPin = rightSpeedPin
        RoboShortcut.rightDirPin = rightDirPin
    }

    //% block="custom move left speed %leftSpeed right speed %rightSpeed left forward %leftForward right forward %rightForward"
    //% leftSpeed.min=0 leftSpeed.max=100
    //% rightSpeed.min=0 rightSpeed.max=100
    //% group="Custom"
    //% weight=68
    export function customDrive(leftSpeed: number, rightSpeed: number, leftForward: boolean, rightForward: boolean): void {
        drive(leftSpeed, rightSpeed, leftForward, rightForward)
    }

    //% block="set ultrasonic trig %trig echo %echo max cm %maxCm"
    //% maxCm.min=20 maxCm.max=5000
    //% group="Sensors"
    //% weight=60
    export function setUltrasonic(trig: DigitalPin, echo: DigitalPin, maxCm: number): void {
        ultrasonicTrig = trig
        ultrasonicEcho = echo
        ultrasonicMaxCm = clamp(maxCm, 20, 5000)
    }

    //% block="ultrasonic distance %unit"
    //% group="Sensors"
    //% weight=59
    export function distance(unit: DistanceUnit): number {
        pins.setPull(ultrasonicTrig, PinPullMode.PullNone)
        pins.digitalWritePin(ultrasonicTrig, 0)
        control.waitMicros(2)
        pins.digitalWritePin(ultrasonicTrig, 1)
        control.waitMicros(10)
        pins.digitalWritePin(ultrasonicTrig, 0)
        let d = pins.pulseIn(ultrasonicEcho, PulseValue.High, ultrasonicMaxCm * 58)
        if (unit == DistanceUnit.Inches) return Math.idiv(d, 148)
        return Math.idiv(d, 58)
    }

    //% block="distance is less than %cm cm"
    //% cm.min=0 cm.max=5000
    //% group="Sensors"
    //% weight=58
    export function distanceLessThan(cm: number): boolean {
        return distance(DistanceUnit.Centimeters) < cm
    }

    //% block="set RGB pin %pin brightness %brightness"
    //% brightness.min=0 brightness.max=100
    //% group="RGB LED"
    //% weight=50
    export function setRgb(pin: DigitalPin, brightness: number): void {
        rgbPin = pin
        rgbBrightness = clamp(brightness, 0, 100)
    }

    //% block="RGB show color %color"
    //% group="RGB LED"
    //% weight=49
    export function rgbColor(color: RgbColor): void {
        let r = (color >> 16) & 0xff
        let g = (color >> 8) & 0xff
        let b = color & 0xff
        let buf = pins.createBuffer(3)
        buf[0] = Math.idiv(g * rgbBrightness, 100)
        buf[1] = Math.idiv(r * rgbBrightness, 100)
        buf[2] = Math.idiv(b * rgbBrightness, 100)
        light.sendWS2812Buffer(buf, rgbPin)
    }
}
