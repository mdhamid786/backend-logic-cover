// What is a Promise in Node.js
// A Promise represents the eventual result of an asynchronous operation.
// It can either:
// Resolve → when the operation succeeds, or
// Reject → when the operation fails.

// | State                    | Description                                            |
// | ------------------------ | ------------------------------------------------------ |
// | **Pending**              | The async operation is not yet complete.               |
// | **Fulfilled (Resolved)** | Operation completed successfully and returned a value. |
// | **Rejected**             | Operation failed and returned an error.                |

// Basic Example
// const myPromise = new Promise((resolve, reject) => {
//   const success = false;
//   if (success) {
//     resolve("Operation successful!");
//   } else {
//     reject("Operation failed");
//   }
// });

// myPromise
//   .then((result) => {
//     console.log(result); // Runs if resolved
//   })
//   .catch((err) => {
//     console.error(err); // Runs if rejected
//   })
//   .finally(() => {
//     console.log("finally executed"); // Runs always
//   });

//   🔹 Async / Await (Simplified Promise Handling)

// const fetchData = ()=>{
//     return new Promise((resolve, reject)=> {
//          setTimeout(() => {
//             resolve("User Data Fetch !")
//          }, 3000);
//     })
// }

// const getData = async () => {
//    try {
//     const result =  await fetchData()
//     console.log(result);

//    } catch (error) {
//        console.error(error)
//    }
// }

// getData()

// 3. Promise.all([p1, p2, ...])
// Runs multiple promises in parallel and waits for all to finish.
// If any promise fails → the whole thing rejects.

// const p1 = Promise.resolve("First done");
// const p2 = new Promise((res) => setTimeout(() => res("Second done"), 1000));
// const p3 = Promise.resolve("Third done");

// Promise.all([p1, p2, p3])
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   })
//   .finally(() => {
//     console.log("Finallay black");
//   });

// 4. Promise.race([p1, p2, ...])
// Returns the first promise that resolves or rejects.

// const fast = new Promise(res => setTimeout(() => res("⚡ Fast one"), 500));
// const slow = new Promise(res => setTimeout(() => res("🐢 Slow one"), 1500));

// Promise.race([fast, slow]).then((result)=>console.log(result))

// 5. Promise.allSettled([p1, p2, ...])
// Waits for all promises to finish (fulfilled or rejected),
// and returns their status + result.

const p1 = Promise.resolve("Done 1");
const p2 = Promise.reject("Failed 2");

Promise.allSettled([p1, p2]).then((result) => console.log(result));
