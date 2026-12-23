input.onLogoEvent(TouchButtonEvent.Pressed, function () {
	
})
input.onButtonPressed(Button.A, function () {
    basic.showString("A")
    for (let index = 0; index < 5; index++) {
        basic.pause(500)
        basic.pause(500)
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    for (let index = 0; index < 5; index++) {
    	
    }
})
basic.showIcon(IconNames.Happy)
basic.pause(2000)
basic.clearScreen()
basic.forever(function () {
    basic.showIcon(IconNames.Heart)
    basic.pause(200)
    basic.showIcon(IconNames.SmallHeart)
    basic.pause(200)
})
