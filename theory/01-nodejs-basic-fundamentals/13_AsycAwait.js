// AsyncAwait in Node.js – Explained

// Async/Await is a modern way to handle asynchronous code in Node.js.
// It’s built on Promises and makes asynchronous code look like synchronous code, improving readability and maintainability.


// 1. How It Works
// async function: Declares a function as asynchronous. It always returns a Promise.
// await keyword: Pauses execution inside an async function until the Promise resolves or rejects.


// async function example() {
//   const result = await Promise.resolve("Hello Node.js");
//   console.log(result);
// }

// example(); // Output: Hello Node.js


// 2. Async/Await with Error Handling

// const fetchData = async () => {
//    try {
//     const data = await Promise.reject("this is network error")
//     console.log(data);
    
//    } catch (error) {
//       console.log(error);
      
//    }
// }
// fetchData()

// 🔹 3. Example with Node.js fs module
// const fs = require("fs").promises;

// async function readFileExample() {
//   try {
//     const content = await fs.readFile("file.txt", "utf8");
//     console.log("File content:", content);
//   } catch (err) {
//     console.error("Failed to read file:", err.message);
//   }
// }

// readFileExample();


// 4. Running Multiple Promises in Parallel


// const p1 = Promise.resolve("First");
// const p2 = Promise.resolve("Second");

// async function runAll() {
//   try {
//     const results = await Promise.all([p1, p2]);
//     console.log(results); // Output: ['First', 'Second']
//   } catch (err) {
//     console.error(err);
//   }
// }

// runAll();


// 5. Advantages of Async/Await
// Cleaner syntax than callbacks or .then() chains.
// Easier error handling with try...catch.
// Makes asynchronous code appear synchronous → easier to read and debug.
// Works seamlessly with Node.js Promise-based APIs (fs.promises, axios, fetch, database queries).
// 🔹 6. Important Notes
// await only works inside async functions.
// Always use try–catch for error handling in async/await.
// For multiple async operations, prefer Promise.all() to run them concurrently.
// 💡 7. Interview One-Liner
// Async/Await in Node.js allows writing asynchronous code in a synchronous style using async
//  functions and await keyword, built on Promises, with easier error handling via try…catch.