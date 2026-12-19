/*
 * Problem: Basic Calculator
 * LeetCode: 224
 *
 * Given a string containing digits, '+', '-', '(', ')', and spaces,
 * evaluate the expression and return its result.
 *
 * Approach 1: Brute Force — O(n²) time, O(n) auxiliary space
 * Approach 2: Stack — O(n) time, O(n) auxiliary space
 */

// ============================================================
// Approach 1: Brute Force — Repeated Parentheses Evaluation
// ============================================================

function evaluateFlatExpression(expression) {
  let total = 0;
  let number = 0;
  let sign = 1;
  let expectingNumber = true;

  for (const char of expression) {
    if (char >= "0" && char <= "9") {
      number = number * 10 + Number(char);
      expectingNumber = false;
    } else if (char === "+" || char === "-") {
      if (expectingNumber) {
        // Handle unary signs, including expressions like 1--2.
        if (char === "-") sign *= -1;
      } else {
        total += sign * number;
        number = 0;
        sign = char === "-" ? -1 : 1;
        expectingNumber = true;
      }
    }
  }

  return total + sign * number;
}

function calculateBruteForce(s) {
  let expression = s.replace(/\s/g, "");

  while (expression.includes("(")) {
    const closeIndex = expression.indexOf(")");
    const openIndex = expression.lastIndexOf("(", closeIndex);

    const innerExpression = expression.slice(openIndex + 1, closeIndex);

    const innerResult = evaluateFlatExpression(innerExpression);

    expression =
      expression.slice(0, openIndex) +
      innerResult +
      expression.slice(closeIndex + 1);
  }

  return evaluateFlatExpression(expression);
}

// ============================================================
// Approach 2: Optimized — Single Pass Using Stack
// ============================================================

function calculateOptimized(s) {
  let result = 0;
  let number = 0;
  let sign = 1;

  const stack = [];

  for (const char of s) {
    if (char >= "0" && char <= "9") {
      number = number * 10 + Number(char);
    } else if (char === "+") {
      result += sign * number;
      number = 0;
      sign = 1;
    } else if (char === "-") {
      result += sign * number;
      number = 0;
      sign = -1;
    } else if (char === "(") {
      // Save the result and sign before entering parentheses.
      stack.push(result);
      stack.push(sign);

      result = 0;
      sign = 1;
      number = 0;
    } else if (char === ")") {
      result += sign * number;
      number = 0;

      const previousSign = stack.pop();
      const previousResult = stack.pop();

      result = previousResult + previousSign * result;
      sign = 1;
    }
  }

  return result + sign * number;
}

// ============================================================
// Test Cases
// ============================================================

const testCases = [
  {
    input: "1 + 1",
    expected: 2,
  },
  {
    input: " 2-1 + 2 ",
    expected: 3,
  },
  {
    input: "(1+(4+5+2)-3)+(6+8)",
    expected: 23,
  },
  {
    input: "-(2+3)",
    expected: -5,
  },
  {
    input: "- (3 + (4 + 5))",
    expected: -12,
  },
  {
    input: "1-(     -2)",
    expected: 3,
  },
  {
    input: "0",
    expected: 0,
  },
  {
    input: "2147483647",
    expected: 2147483647,
  },
  {
    input: "1-(2-(3+4))",
    expected: 6,
  },
  {
    input: "((1+2)-(3-4))",
    expected: 4,
  },
];

// ============================================================
// Test Runner
// ============================================================

function runTests() {
  const results = [];

  let bruteForcePassed = 0;
  let optimizedPassed = 0;

  for (const test of testCases) {
    const bruteForceResult = calculateBruteForce(test.input);
    const optimizedResult = calculateOptimized(test.input);

    const bruteForceStatus =
      bruteForceResult === test.expected ? "PASS" : "FAIL";

    const optimizedStatus = optimizedResult === test.expected ? "PASS" : "FAIL";

    if (bruteForceStatus === "PASS") bruteForcePassed++;
    if (optimizedStatus === "PASS") optimizedPassed++;

    results.push({
      Input: test.input,
      Expected: test.expected,
      "Brute Force": bruteForceStatus,
      Optimized: optimizedStatus,
    });
  }

  console.table(results);

  console.log("----------------------------------");
  console.log(`Brute Force: ${bruteForcePassed}/${testCases.length} passed`);
  console.log(`Optimized: ${optimizedPassed}/${testCases.length} passed`);
  console.log(
    `Total: ${bruteForcePassed + optimizedPassed}/${
      testCases.length * 2
    } checks passed`,
  );
  console.log("----------------------------------");
}

runTests();
