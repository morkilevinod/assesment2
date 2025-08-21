const EventEmitter = require("events");

class ItemEmitter extends EventEmitter {}
const dataManagerEvents = new ItemEmitter();

module.exports = dataManagerEvents;
