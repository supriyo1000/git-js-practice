console.log("Starting calculator app...");
console.log("Calculator version 1.0.0");
console.log("Starting calculator app...");


function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

console.log("add(2, 3) =", add(2, 3));
console.log("multiply(2, 3) =", multiply(2, 3));
console.log("divide(10, 2) =", divide(10, 2));
