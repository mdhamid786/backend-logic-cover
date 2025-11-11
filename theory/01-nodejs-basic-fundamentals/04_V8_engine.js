// V8 JavaScript Engine – Explained Simply and Professionally

// The V8 Engine is an open-source JavaScript engine developed by Google.
// It’s written in C++ and is responsible for executing JavaScript code — converting it into machine code that your computer’s CPU can understand directly.

// It’s the core engine behind both Google Chrome and Node.js.




// 1. What It Does

// V8 takes JavaScript source code → parses it → compiles it into machine code → executes it efficiently.
// It does not interpret JS line-by-line (like older engines); instead, it compiles JS into optimized machine code for better performance.




// | Feature                            | Description                                              |
// | ---------------------------------- | -------------------------------------------------------- |
// | **Written in C++**                 | Provides low-level performance and system access.        |
// | **Just-In-Time (JIT) Compilation** | Converts JS into machine code *at runtime* for speed.    |
// | **Garbage Collection**             | Automatically manages memory and removes unused objects. |
// | **Cross-Platform**                 | Works on Windows, macOS, Linux, etc.                     |
// | **Used by Node.js**                | Node.js embeds V8 to execute JS on the server-side.      |



// 3. How V8 Executes JavaScript
// Step-by-step process:
// Parsing – V8 parses the JavaScript code into an Abstract Syntax Tree (AST).
// Compilation – The AST is compiled into bytecode or machine code using a JIT compiler.
// Execution – The machine code runs directly on the CPU.
// Optimization – Frequently used code paths are recompiled and optimized by V8’s “TurboFan” optimizer.
// Garbage Collection – Unused memory is cleaned automatically by V8.



// 4. V8 in Node.js

// In Node.js, V8:
// Executes JavaScript code on the server.
// Works with libuv (for async I/O) to make Node.js non-blocking and high-performance.
// Exposes Node’s built-in modules (fs, http, etc.) through C++ bindings.


// JavaScript Code
//       │
//       ▼
//   Parser (AST)
//       │
//       ▼
// Ignition (Interpreter)
//       │
//       ▼
// TurboFan (Optimizer)
//       │
//       ▼
//  Machine Code Execution
