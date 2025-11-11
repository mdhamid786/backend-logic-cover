// 1. What is I/O?

// I/O (Input/Output) operations are tasks that involve external resources —
// like reading/writing files, database queries, network requests, or API calls.

// These operations are time-consuming compared to CPU tasks (like loops or calculations).
// How JavaScript (Node.js) handles them — blocking or non-blocking — defines its performance model.

// 🔹 2. Blocking I/O (Synchronous I/O)

// In blocking I/O, the code waits for an operation to complete before moving on to the next line.
// The thread is blocked during this waiting period.

// const fs = require("fs")

// const data = fs.readFileSync("file.txt","utf8")
// console.log(data);
// console.log("This will run after the file is read");


// Explanation:
// The program stops execution until the file reading is done.
// If the file is large, this blocks the Event Loop and other operations.


// 3. Non-Blocking I/O (Asynchronous I/O)

// In non-blocking I/O, operations are delegated to background threads (libuv in Node.js).
// The main thread continues executing other code while the operation completes in parallel.

// const fs = require("fs")


// const data = fs.readFile("file.txt","utf8", (err, data)=> {
//     console.log(data);
// })
// console.log("This runs immediately, without waiting");


// Explanation:
// File reading happens in the background.
// The callback executes later (added to Event Loop queue).
// The main thread remains non-blocked.


// | Feature               | **Blocking I/O**              | **Non-Blocking I/O**                 |
// | --------------------- | ----------------------------- | ------------------------------------ |
// | **Execution**         | Waits for I/O to complete     | Doesn’t wait; moves to next task     |
// | **Thread Usage**      | Single thread blocked         | Uses background thread pool          |
// | **Performance**       | Slower for concurrent I/O     | Faster, scalable for many requests   |
// | **Example**           | `fs.readFileSync()`           | `fs.readFile()`                      |
// | **Use Case**          | Simple scripts, startup tasks | Servers, APIs, concurrent operations |
// | **Event Loop Impact** | Blocks it                     | Keeps it running smoothly            |




// 5. How Node.js Handles Non-Blocking I/O
// Node.js uses the libuv library for managing asynchronous operations.
// libuv maintains a thread pool (default 4 threads).
// Long-running I/O tasks are delegated to these worker threads.
// Once completed, callbacks are queued for execution via the Event Loop.
// ✅ Result → Main thread remains responsive while I/O tasks run in background.
// 💬 6. Common Interview Questions

// 🟢 Basic

// What is the difference between blocking and non-blocking I/O?
// → Blocking waits for I/O to finish; non-blocking allows other code to run meanwhile.

// Which I/O model does Node.js use?
// → Non-blocking I/O powered by libuv and the Event Loop.

// Example of blocking vs non-blocking in Node.js?
// → fs.readFileSync() (blocking) vs fs.readFile() (non-blocking).

// 🟡 Intermediate

// How does non-blocking I/O improve scalability in Node.js?
// → It allows handling thousands of concurrent requests efficiently since no thread is idle waiting for I/O.

// What happens if a blocking function runs in Node.js?
// → It blocks the Event Loop, delaying all other asynchronous tasks.

// Is setTimeout() an example of non-blocking I/O?
// → Yes — the delay runs asynchronously without blocking the main thread.

// 🔴 Advanced

// How does Node.js achieve concurrency with a single thread?
// → By offloading I/O operations to libuv’s thread pool, while the Event Loop keeps processing other tasks.

// What’s the difference between non-blocking and asynchronous?
// →

// Non-blocking: Function returns immediately (may still use polling).

// Asynchronous: Completion is notified later via callbacks, Promises, or events.

// All async functions are non-blocking, but not all non-blocking functions are fully async.

// What if you perform CPU-intensive work in Node.js?
// → It blocks the Event Loop — should be offloaded to worker threads or child processes



// 7. Real-life Example
// 🧩 Blocking Web Server (Bad)


// const http = require("http");
// const fs = require("fs");

// http.createServer((req, res) => {
//   const data = fs.readFileSync("file.txt", "utf8"); // Blocking
//   res.end(data);
// }).listen(4000);



// Non-Blocking Web Server (Good)

// const http = require("http");
// const fs = require("fs");

// http.createServer((req, res) => {
//   fs.readFile("file.txt", "utf8", (err, data) => { // Non-blocking
//     res.end(data);
//   });
// }).listen(5000);



// 8. Key Takeaways

// Blocking I/O stops execution until done.
// Non-blocking I/O lets other operations run in parallel.
// Node.js achieves non-blocking behavior using libuv’s event-driven architecture.
// Avoid blocking code (like loops, crypto, or sync file ops) in production servers.
// For heavy CPU tasks → use Worker Threads or child_process.