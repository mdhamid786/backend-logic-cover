// Single-Threaded Nature of Node.js – Explained Clearly

// Node.js is often described as single-threaded, but it’s important to understand what that really
// means and how it still handles multiple tasks efficiently.





// 1. What “Single-Threaded” Means

// Node.js executes JavaScript code in a single main thread — one line of code at a time.
// This means:
// There is only one main thread responsible for running your JavaScript.
// The Event Loop manages all incoming requests in this single thread.
// However — and this is key — Node.js is not limited to one thread overall.


// 2. The Complete Picture
// While Node.js runs JavaScript in a single thread, it can still perform many operations concurrently using non-blocking I/O and a background thread pool (via libuv).
// Here’s how it works:
// Main Thread	Runs your JavaScript code and handles the event loop.
// libuv Thread Pool	Handles expensive operations (like file I/O, DNS lookups, encryption) in the background.
// Event Loop	Decides when to process callbacks and events without blocking the main thread.

// So, the JavaScript execution is single-threaded, but I/O operations use multiple threads internally.



// const fs = require("fs");

// console.log("Start");

// fs.readFile("file.txt", "utf8", (err, data) => {
//   console.log("File read complete");
// });

// console.log("End");




// | Feature              | Blocking I/O                                         | Non-Blocking I/O                          |
// | -------------------- | ---------------------------------------------------- | ----------------------------------------- |
// | **Execution Type**   | Synchronous                                          | Asynchronous                              |
// | **Thread Behavior**  | Main thread waits for I/O                            | Main thread continues execution           |
// | **Performance**      | Slower for multiple requests                         | Faster and scalable                       |
// | **Use Case**         | Simple scripts or tasks needing sequential execution | Web servers, APIs, real-time applications |
// | **Example Function** | `fs.readFileSync()`                                  | `fs.readFile()`                           |




// 5. How Node.js Handles Non-Blocking I/O

// Node.js uses libuv to manage I/O tasks in the background.
// When an operation (like file read or network call) starts:
// It’s offloaded to libuv’s thread pool.
// The Event Loop continues processing other code.
// Once done, the callback or Promise result is added to the Event Queue.
// The Event Loop picks it up and executes it.




// 6. In One Line (Interview Answer)

// Blocking I/O waits for operations to finish before moving on, while
// Non-blocking I/O allows other code to run while I/O tasks complete in the background —
// making Node.js fast, efficient, and scalable for concurrent operations.