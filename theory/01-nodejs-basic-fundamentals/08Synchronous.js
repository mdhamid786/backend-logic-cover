// Synchronous vs Asynchronous Programming – JavaScript Interview Guide


// 1. What is Synchronous Programming?

// Synchronous code executes line by line, one statement at a time.
// Each operation must finish before the next starts, so long-running tasks can block the thread.

// console.log("A");
// console.log("B");
// console.log("C");
// All lines execute in order, waiting for the previous one to complete.



// 2. What is Asynchronous Programming?

// Asynchronous code allows non-blocking execution.
// Long-running operations (e.g., API calls, file reads) run in the background, and their callbacks execute later when results are ready.


// console.log("A");

// setTimeout(() => {
//   console.log("B");
// }, 1000);

// console.log("C");
// setTimeout is asynchronous — it runs after the delay without blocking the rest of the code.


// 3. Why is This Important in JavaScript?

// JavaScript runs in a single thread (one call stack).
// Without asynchronous handling, tasks like file reads or network requests would block the entire program.
// The Event Loop enables asynchronous execution using callbacks, Promises, and async/await.



// | Feature          | **Synchronous**             | **Asynchronous**                           |
// | ---------------- | --------------------------- | ------------------------------------------ |
// | **Execution**    | Line-by-line, blocking      | Non-blocking, runs concurrently            |
// | **Performance**  | Slower for I/O tasks        | Faster, no waiting                         |
// | **Thread Usage** | Single thread               | Uses background threads (libuv in Node.js) |
// | **Examples**     | Regular loops, calculations | setTimeout, fetch, Promises                |
// | **Blocking**     | Yes                         | No                                         |
// | **Use Case**     | Quick, predictable tasks    | I/O, network, DB queries                   |




// 5. Common Interview Questions
// 🟢 Basic

// What is the difference between synchronous and asynchronous code?
// → Synchronous blocks execution; asynchronous doesn’t — it continues while waiting for operations to complete.

// Why is JavaScript asynchronous by design?
// → To handle I/O and user interactions efficiently in a single-threaded environment.

// What are examples of synchronous and asynchronous APIs in JS?
// → Synchronous: for, while, console.log()
// Asynchronous: setTimeout, fetch, Promise, fs.readFile() (Node.js).

// 🟡 Intermediate

// What happens if you run a long synchronous loop in JavaScript?
// → It blocks the Event Loop, freezing the UI or delaying other async operations.

// How do Promises make asynchronous code easier to manage?
// → Promises replace nested callbacks with cleaner .then() / .catch() chains.

// What is async/await?
// → Syntactic sugar over Promises that allows writing asynchronous code that looks synchronous.

// 🔴 Advanced

// How does Node.js handle asynchronous I/O internally?
// → Through the libuv thread pool — it delegates I/O tasks to worker threads, and once done, pushes callbacks to the Event Loop.

// What is the difference between setTimeout and Promises in terms of Event Loop?
// → setTimeout → macrotask queue (lower priority)
// Promise.then → microtask queue (higher priority).

// What problems can occur with too much synchronous code?
// → It blocks rendering, delays async tasks, and causes performance lag (“main thread blocking”).

// 6. Example Comparison


// Synchronous
// function task1() {
//   console.log("Task 1 done");
// }
// function task2() {
//   console.log("Task 2 done");
// }
// task1();
// task2();


// Asynchronous
// function task1() {
//   setTimeout(() => console.log("Task 1 done"), 1000);
// }
// function task2() {
//   console.log("Task 2 done");
// }
// task1();
// task2();

// 7. Key Takeaways

// Synchronous = Blocking, predictable order.
// Asynchronous = Non-blocking, tasks run in background.
// The Event Loop decides when async code executes.
// Promises and async/await help write cleaner async code.
// In interviews, always mention Event Loop + Microtask Queue when explaining async behavior.