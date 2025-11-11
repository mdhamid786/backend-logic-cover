//  Callback Hell — Complete Interview Notes
//  1. What is Callback Hell?

// Callback Hell (also known as the Pyramid of Doom) occurs when multiple asynchronous operations depend on 
// each other and are nested deeply using callbacks.
// This makes code hard to read, debug, and maintain.

// doSomething(function (result1 = true) {
//   doSomethingElse(result1, function (result2) {
//     doThirdThing(result2, function (result3) {
//       doFourthThing(result3, function (result4) {
//         console.log("Final result:", result4);
//       });
//     });
//   });
// });


// Why Does Callback Hell Happen?
// Because JavaScript is asynchronous and single-threaded, we often use callbacks to handle operations that take time — like:
// Reading files (fs.readFile)
// Database queries
// API requests
// Timers (setTimeout, setInterval)
// When multiple async tasks depend on each other’s results, developers end up nesting callbacks to maintain the correct order of execution.


// | Problem             | Description                             |
// | ------------------- | --------------------------------------- |
// | **Readability**     | Deeply nested code is hard to follow    |
// | **Maintainability** | Changing one part may break others      |
// | **Error Handling**  | Managing errors for each level is messy |
// | **Debugging**       | Stack traces become confusing           |
// | **Reusability**     | Nested callbacks are hard to modularize |




// 6. Common Interview Questions
// 🟢 Basic

// What is callback hell?
// → Callback hell is a situation where callbacks are nested within other callbacks, making code difficult to read and maintain.

// Why does callback hell occur?
// → Because JavaScript executes asynchronously, developers nest callbacks to maintain sequence.

// 🟡 Intermediate

// How can you avoid callback hell?
// → Use Promises, async/await, modular functions, or libraries like async.js.

// What are Promises and how do they solve callback hell?
// → Promises flatten nested callbacks by allowing .then() chaining and centralized .catch() error handling.

// 🔴 Advanced

// How does async/await improve over Promises?
// → It allows writing asynchronous code in a synchronous style using await, improving readability and debugging.

// What is the difference between Promises and Callbacks in terms of error handling?
// → In callbacks, errors must be handled manually for each function; in Promises, they bubble up to a single .catch().

// Can callback hell occur with Promises?
// → Yes, if .then() chains are misused or nested unnecessarily — but it’s rare with proper design.
