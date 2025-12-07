function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

// BUG: subtract is implemented wrong on purpose
function subtract(a, b) {
  return a + b; // should be a - b
}

console.log("add(2, 3) =", add(2, 3));
console.log("multiply(2, 3) =", multiply(2, 3));
console.log("subtract(5, 2) =", subtract(5, 2));
