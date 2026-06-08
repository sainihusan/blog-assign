const fs = require("fs");

console.log("1. Synchronous code runs first.");

setTimeout(() => {
  console.log("4. setTimeout is a timer macrotask.");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise callbacks run in the microtask queue.");
});

fs.readFile(__filename, () => {
  console.log("5. File-system callbacks run after I/O completes.");
});

console.log("2. More synchronous code still runs before async callbacks.");
