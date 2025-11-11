// 1. What Is Error Handling in Node.js
// Error handling is how Node.js detects, reports, and recovers from runtime errors.
// Since Node.js is asynchronous and single-threaded, you must handle errors properly to prevent your app from crashing.


// | Type                    | Description                                           | Example                                       |
// | ----------------------- | ----------------------------------------------------- | --------------------------------------------- |
// | **Synchronous errors**  | Occur during execution of normal code                 | `throw new Error('Something broke!')`         |
// | **Asynchronous errors** | Occur inside async callbacks, promises, or events     | Errors inside `setTimeout()`, API calls, etc. |
// | **Operational errors**  | Expected issues (e.g., file not found, invalid input) | `ENOENT`, `ECONNREFUSED`                      |
// | **Programmer errors**   | Bugs in logic or code                                 | Using undefined variables, bad syntax         |


// 3. Common Error Handling Patterns
// 🧩 Pattern 1: Try–Catch (for synchronous and async/await)
// Use try...catch for synchronous or async/await code.

// function syncErrorExample() {
//   try {
//     throw new Error("Something went wrong!")
//   } catch (err) {
//     console.error("Caught error:", err.message);
//   }
// }

// syncErrorExample();


// With async/await:

// async function asyncErrorExample() {
//   try {
//     const data = await fetch("https://wrong-url");
//   } catch (err) {
//     console.error("Fetch failed:", err.message);
//   }
// }

// asyncErrorExample();


// Pattern 2: Error-First Callback Pattern
// Most Node.js core modules (like fs, http, etc.) use this pattern.
// The first argument of the callback is always an error object (if any).

// const fs = require("fs");

// fs.readFile("file.txt", "utf8", (err, data) => {
//   if (err) {
//     console.error("❌ Error reading file:", err.message);
//     return;
//   }
//   console.log("📄 File content:", data);
// });
// Rule: Always check if (err) first.



// Pattern 3: Promise .catch()
// When using Promises, handle errors with .catch().

// const fetchData = () => Promise.reject("Network error");

// fetchData()
//   .then(data => console.log(data))
//   .catch(err => console.error("Caught:", err));


// 🧩 Pattern 4: Global Error Handling
// Use global handlers to catch unhandled errors and promise rejections.


// process.on("uncaughtException", (err) => {
//   console.error("💥 Uncaught Exception:", err);
//   process.exit(1); // Always exit after a fatal error
// });

// process.on("unhandledRejection", (reason, promise) => {
//   console.error("🚨 Unhandled Rejection:", reason);
// });


// 🧩 Pattern 6: Custom Error Classes
// Define reusable error classes for specific types.

// class AppError extends Error {
//   constructor(message, statusCode) {
//     super(message);
//     this.statusCode = statusCode;
//     this.isOperational = true;
//   }
// }

// throw new AppError("Resource not found", 404);


// | Practice                                   | Why it’s Important         |
// | ------------------------------------------ | -------------------------- |
// | ✅ Always handle both sync and async errors | Prevents process crash     |
// | ✅ Return meaningful error messages         | Helps debugging            |
// | ✅ Use `next(err)` in Express               | Keeps code DRY             |
// | ✅ Use `AppError` classes                   | For consistent structure   |
// | ⚠️ Avoid throwing strings                  | Always use `Error` objects |
// | ⚠️ Don’t swallow errors silently           | Always log or return them  |
// | ✅ Use monitoring tools (Sentry, Winston)   | To track production errors |
