//  JavaScript Event Loop — Interview Guide (Basic to Advanced)
//  1. What is the Event Loop?

// The Event Loop is the mechanism that enables JavaScript (which is single-threaded) to handle asynchronous operations.
// It continuously checks whether the Call Stack is empty and moves tasks from queues (microtask/macrotask) to be executed on the stack.
// It manages the execution of code, handling of events, and execution of queued tasks — all on a single thread.

// 2. Core Components

// | Component                            | Description                                                                                  |
// | ------------------------------------ | -------------------------------------------------------------------------------------------- |
// | **Call Stack**                       | Executes synchronous code (LIFO order).   t’s pushed and popped to the stack.                                                   |
// | **Heap**                             | Memory area for objects and variables.                                                       |
// | **Microtask Queue**                  | For Promises, `process.nextTick`, and `MutationObserver`. Runs first after the stack clears. |
// | **Macrotask Queue (Callback Queue)** | For `setTimeout`, `setInterval`, `setImmediate`, and I/O. Runs after all microtasks.         |
// | **Event Loop**                       | Manages coordination between stack and queues.                                               |
// | **Thread Pool (Node.js)**            | Handles heavy I/O or file system/network operations outside the main thread using libuv.                                 |


// console.log("1");

// setTimeout(() => console.log("2"), 0);

// Promise.resolve().then(() => console.log("3"));

// console.log("4");



// 4. Microtask vs Macrotask

// | Aspect        | **Microtask Queue**               | **Macrotask Queue**          |
// | ------------- | --------------------------------- | ---------------------------- |
// | **Priority**  | Higher                            | Lower                        |
// | **Examples**  | Promises, `process.nextTick`      | `setTimeout`, `setImmediate` |
// | **When Runs** | After current execution completes | After all microtasks finish  |
// | **Purpose**   | Fast, small tasks                 | Scheduled/delayed tasks      |




// 5. Event Loop Phases (Node.js)

// | Phase                 | Description                                           | Examples |
// | --------------------- | ----------------------------------------------------- | -------- |
// | **Timers**            | Executes `setTimeout` / `setInterval` callbacks.      |          |
// | **Pending Callbacks** | System-level callbacks (e.g., TCP errors).            |          |
// | **Idle/Prepare**      | Internal phase (not user-accessible).                 |          |
// | **Poll**              | Executes I/O callbacks and waits for new events.      |          |
// | **Check**             | Executes `setImmediate()` callbacks.                  |          |
// | **Close Callbacks**   | Executes close event handlers (`socket.on('close')`). |          |





//  6. Common Interview Questions
//  Basic Level

// Is JavaScript single-threaded or multi-threaded?
// → Single-threaded (only one call stack).

// Why is JavaScript non-blocking?
// → Because of the Event Loop and asynchronous callback handling via libuv.

// What is a callback function?
// → A function passed as an argument that executes after another function completes.

// What are synchronous and asynchronous operations?
// → Synchronous executes line-by-line; Asynchronous executes later without blocking the main thread.

//  Intermediate Level

// Difference between setTimeout() and Promise.then()?
// → setTimeout → macrotask; Promise.then → microtask (executes earlier).

// What is process.nextTick()?
// → Node.js-specific microtask that runs before any other microtask after the current phase.

// What happens when both microtasks and macrotasks are queued?
// → All microtasks are executed first, then one macrotask, then microtasks again, and so on.

// Why might a setTimeout(..., 0) not execute immediately?
// → It’s queued as a macrotask and must wait until all synchronous and microtasks finish.

//  Advanced Level

// How does Node.js handle async I/O internally?
// → Via the libuv thread pool, which handles operations on separate threads and sends results to the Event Loop when done.

// What is the difference between process.nextTick() and setImmediate()?



// | Feature | `process.nextTick()` | `setImmediate()` |
// |----------|----------------------|------------------|
// | **Queue** | Microtask | Macrotask |
// | **When executed** | Before next event loop tick | In the check phase (after poll) |
// | **Use case** | Immediate follow-up tasks | Execute after I/O or poll phase |


// Can Event Loop run parallel tasks?
// → No, it runs in a single thread, but offloads I/O tasks to background threads via libuv.

// What happens if a microtask continuously queues itself?
// → It blocks the Event Loop (infinite loop) — causing performance freeze.

// Explain the difference between browser and Node.js Event Loop.
// → Both follow the same core principle, but Node.js adds phases (timers, poll, check) via libuv.

// 🕹️ 7. Key Takeaways
// JavaScript → Single-threaded, asynchronous, and non-blocking.
// Microtasks > Macrotasks in priority.
// Event Loop ensures smooth async operation by managing queues and stack.
// libuv gives Node.js multi-threaded power behind the scenes.
// Misunderstanding microtask timing often causes bugs in async code.




// 8. Quick Visual Summary


//  ┌──────────────────────────┐
//  │   Call Stack             │  ← executes current code
//  └──────────────┬───────────┘
//                 ↓
//         ┌───────────────┐
//         │ Microtask Q   │  ← (Promises, nextTick)
//         └───────────────┘
//                 ↓
//         ┌───────────────┐
//         │ Macrotask Q   │  ← (setTimeout, I/O)
//         └───────────────┘
//                 ↓
//         Event Loop cycles again...
