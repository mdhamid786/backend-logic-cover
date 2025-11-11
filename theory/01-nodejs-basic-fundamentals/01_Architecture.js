
// ############# What is NodeJs #############
// Node.js is an open-source, cross-platform JavaScript runtime environment that allows you to run JavaScript on the server-side (outside the browser).
// It’s built on Google’s V8 JavaScript engine (the same engine used in Chrome), which makes it fast, lightweight, and efficient — ideal for scalable network applications.



// ############# What is Node.js Used For #############
// Building RESTful APIs
// Real-time applications (e.g., chat apps, live notifications)
// Microservices
// Streaming applications
// Server-side rendering with frameworks like Next.js



// ############# Node.js Architecture Overview #############

// Node.js follows an asynchronous, event-driven, single-threaded architecture with a non-blocking I/O model.
// This design allows Node.js to handle many concurrent requests efficiently without creating multiple threads.




// ############# Node.js Architecture Components  #############

// Here’s the breakdown:

// 1. V8 Engine
// Compiles JavaScript code into machine code.
// Provides high performance (since it runs directly on the system’s CPU).

// 2. Single Thread
// Node.js runs in a single main thread.
// But it can handle multiple concurrent requests through the event loop and callback queue.

// 3. Event Loop
// The core of Node.js.
// Continuously listens for and processes events (like I/O operations).
// Handles callbacks asynchronously without blocking the main thread.

// 4. Event Queue (Callback Queue)
// Stores incoming requests or callbacks waiting to be executed by the event loop.

// 5. Libuv
// A C library that provides event loop and thread pool.
// Handles non-blocking I/O operations like file reading, DNS lookup, or network requests in the background.

// 6. Thread Pool (from Libuv)
// Although Node.js uses a single thread for JS execution, certain operations (like file I/O or encryption) are offloaded to the thread pool.
// This prevents the main event loop from getting blocked.

// 7. C/C++ Bindings
// Bridges the JavaScript code (via V8) to lower-level system functionalities (like file systems, sockets, etc.).


// ############# How Node.js Handles a Request (Flow)  #############

// Client sends a request (e.g., HTTP request).
// Event loop receives the request.
// If the request is simple (like reading from cache or returning data), it’s processed immediately.
// If the request is I/O heavy (like reading from disk or database), it’s offloaded to the thread pool.
// Once the operation completes, the callback is pushed to the event queue.
// The event loop picks the callback and executes it.
// Response is sent back to the client — all without blocking other requests.


//         ┌──────────────────────────────┐
//         │          CLIENTS             │
//         └──────────────┬───────────────┘
//                        │
//                        ▼
//               ┌────────────────┐
//               │  EVENT LOOP    │
//               └────────────────┘
//                        │
//         ┌──────────────┼───────────────┐
//         ▼                              ▼
//    ┌──────────┐                  ┌──────────────┐
//    │ Callbacks│                  │  Thread Pool │
//    └──────────┘                  └──────────────┘
//                                       │
//                              ┌────────┴────────┐
//                              ▼                 ▼
//                      ┌────────────┐     ┌────────────┐
//                      │ File System│     │ Network I/O│
//                      └────────────┘     └────────────┘




// ############# Key Benefits #############

// Fast (thanks to V8 + non-blocking I/O)
// Highly scalable
// Lightweight
// Same language for front-end & back-end (JavaScript)



//  ############# Limitations  #############

// Not suitable for CPU-intensive tasks (e.g., heavy computation or image processing)
// Single-threaded — if the event loop is blocked, performance suffers