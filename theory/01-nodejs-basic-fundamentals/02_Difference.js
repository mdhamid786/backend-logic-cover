// | Term                   | Description                                                                                                                                    |
// | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
// | **JavaScript**         | A **programming language** that runs in browsers or on servers. It defines syntax and behavior (variables, functions, objects, etc.).          |
// | **Browser JavaScript** | JavaScript that runs **inside the web browser** — used to build **interactive web pages** (frontend).                                          |
// | **Node.js**            | A **runtime environment** that allows JavaScript to run **outside the browser**, mainly on servers (backend). Built on Chrome’s **V8 engine**. |




// | Feature                   | Browser JavaScript                                            | Node.js                                                        |
// | ------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------- |
// | **Execution Environment** | Runs inside a browser                                         | Runs on the server (outside browser)                           |
// | **Access to DOM / BOM**   | ✅ Yes (can access HTML, CSS, Window, Document, etc.)          | ❌ No (no DOM or BOM in Node)                                   |
// | **File System Access**    | ❌ Not allowed (for security reasons)                          | ✅ Yes (can read/write files using `fs` module)                 |
// | **APIs Available**        | Web APIs (e.g., `fetch`, `localStorage`, `document`, `alert`) | Node APIs (e.g., `fs`, `http`, `os`, `path`)                   |
// | **Modules**               | Uses **ES Modules** (`import/export`)                         | Uses **CommonJS** (`require/module.exports`) or **ES Modules** |
// | **Global Object**         | `window`                                                      | `global`                                                       |
// | **Package Manager**       | ❌ None                                                        | ✅ **npm (Node Package Manager)**                               |
// | **Primary Use Case**      | Front-end scripting                                           | Backend services, APIs, command-line tools                     |
// | **Example**               | DOM manipulation, event handling, animations                  | REST API, database operations, file handling                   |

// Summary (One-Line Interview Answer)

// JavaScript is the core language.
// Browser JavaScript runs in browsers and interacts with the DOM.
// Node.js is a runtime that allows JavaScript to run on servers using non-blocking I/O for backend development.