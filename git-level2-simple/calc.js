function add(a, b) {
  return a - b; // BUG
}

// # edit calc.js

function subtract(a, b) {
  return a-b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) throw new Error("zero");
  return a / b;
}


module.exports = { add , subtract , multiply , divide};
