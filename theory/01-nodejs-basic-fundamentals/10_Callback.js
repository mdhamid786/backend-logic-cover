// 1. What is a Callback Function?
// A callback is a function passed as an argument to another function, which is then invoked later, usually after an operation completes.

//  Definition:
// A callback is a function that is executed after another function has finished executing — typically used to handle asynchronous operations.

// function greet(name, callback) {
//   console.log(`Hello ${name}`);
//   callback();
// }

// function sayBye() {
//   console.log("Good Bye!");
// }

// greet("Hamid", sayBye);

//sayBye is passed as a callback.
//It executes after greet runs.

// 3. Callbacks in Asynchronous Code
// Callbacks are heavily used in asynchronous operations like API calls, file I/O, and timers.
// Example: Asynchronous Callback (Node.js)

// const fs = require("fs");

// const data = fs.readFile("file.txt", "utf8", (err, data)=> {
//     if(err) return console.error(err.message)
//         console.log(data);

// })
// console.log("Reading file...");

// 4. Synchronous vs Asynchronous Callbacks

// | Type             | Description                                   | Example                         |
// | ---------------- | --------------------------------------------- | ------------------------------- |
// | **Synchronous**  | Executed immediately after the function call  | `arr.forEach(callback)`         |
// | **Asynchronous** | Executed later (after I/O or timer completes) | `fs.readFile()`, `setTimeout()` |

// Example of Both:

// Synchronous callback
// [1, 2, 3].forEach(num => console.log(num));

// // Asynchronous callback
// setTimeout(() => console.log("Executed later"), 1000);

// 5. Callback Hell (Pyramid of Doom)
// When multiple async operations depend on each other, nested callbacks make code unreadable and hard to maintain.

// const fs = require("fs");

// fs.readFile("file.txt", "utf8", (err, data1) => {
//   fs.readFile("file2.txt", "utf8", (err, data2) => {
//     fs.readFile("file3.txt", "utf8", (err, data3) => {
//       console.log(data1, data2, data3);
//     });
//   });
// });

// // console.log(data);
// This nested structure is called callback hell.

// | Feature        | **Callback**            | **Promise** | **Async/Await** |
// | -------------- | ----------------------- | ----------- | --------------- |
// | Syntax         | Nested                  | Chained     | Flat, readable  |
// | Error Handling | Manual (`if(err)`)      | `.catch()`  | `try...catch`   |
// | Readability    | Hard for many async ops | Better      | Best            |
// | Introduced     | ES5                     | ES6         | ES8             |

// 7. Example Conversion
// ❌ Callback Style

// function getData(callback) {
//   setTimeout(() => callback("Data received"), 1000);
// }

// getData(result => console.log(result));

// Promise Style

// function getData() {
//   return new Promise((resolve) =>
//     setTimeout(() => resolve("this is data"), 1000)
//   );
// }

// getData().then((result) => {
//   console.log(result);
// });

// Async/Await Style

// async function main() {
//   const data = await getData();

//   console.log(data);
// }

// main();





// 8. Common Interview Questions
//  Basic

// What is a callback function?
// → A function passed into another function as an argument and executed later.

// Why are callbacks used in JavaScript?
// → To handle asynchronous operations (like I/O, timers, or API calls).

// Give an example of a callback in JavaScript.
// → setTimeout(() => console.log("Done!"), 1000);

//  Intermediate

// What is callback hell? How to avoid it?
// → Deeply nested callbacks that reduce readability. Avoid using Promises or async/await.

// Is a callback always asynchronous?
// → No. Some callbacks are synchronous (e.g., forEach()).

// What happens if you forget to call the callback in Node.js?
// → The parent function might hang or fail to respond.

//  Advanced

// How does Node.js handle async callbacks under the hood?
// → Through the Event Loop — callbacks are queued in the callback queue and executed when the call stack is free.

// Difference between callback and event listener?
// → Callback runs once when passed; an event listener can trigger multiple times when an event occurs.

// In Node.js, how are errors typically handled in callbacks?
// → Using the Error-First Callback Pattern: