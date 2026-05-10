const events = require("events");

const eventEmitter = new events.EventEmitter();

function myEventHandler() {
    console.log("Event detected");
}

eventEmitter.on("message", myEventHandler);

console.log("Waiting for event...");

setInterval(() => {
    eventEmitter.emit("message");
}, 3000);