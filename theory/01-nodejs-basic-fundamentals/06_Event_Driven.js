// Event-Driven Programming in Node.js

// Event-driven programming is one of the core concepts behind how Node.js works.
// It’s what makes Node.js fast, asynchronous, and highly scalable — especially for handling many simultaneous requests.



// 1. What Is Event-Driven Programming?

// Event-driven programming is a programming paradigm where the flow of the program is determined by events — such as user actions, messages, or system signals.
// Instead of running code sequentially, the program waits for events and executes specific functions (handlers or callbacks) when those events occur.




// | Term                         | Description                                                                                      |
// | ---------------------------- | ------------------------------------------------------------------------------------------------ |
// | **Event**                    | A signal that something has happened (e.g., user click, file read complete, request received).   |
// | **Event Emitter**            | An object that **emits events** and allows functions (listeners) to **respond** to those events. |
// | **Event Listener (Handler)** | A **callback function** that runs when a specific event is emitted.                              |
// | **Event Loop**               | Continuously listens for and dispatches events; the heart of Node.js’ non-blocking behavior.     |
