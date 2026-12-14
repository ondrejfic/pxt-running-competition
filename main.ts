type states = "start" | "running" | "end"
let state = "start"      
const threshold = 50     

radio.setGroup(67)
basic.showIcon(IconNames.Asleep)


radio.onReceivedString(function (msg) {
    if (msg == "running" && state == "start") {
        state = "running"
        basic.showIcon(IconNames.Target)
    }
})


input.onButtonPressed(Button.A, function () {
    state = "start"
    basic.showIcon(IconNames.Asleep)
})



basic.forever(function () {
    if (state == "running" && input.lightLevel() < threshold) {
        state = "end"
        radio.sendString("end")
        basic.showIcon(IconNames.Yes)
    }
})