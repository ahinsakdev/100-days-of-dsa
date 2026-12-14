/*
 * Problem: Evaluate Reverse Polish Notation
 * LeetCode: 150
 *
 * Evaluate an arithmetic expression in Reverse Polish Notation.
 * Valid operators: +, -, *, /
 */

// --------------------------------------------------
// Approach 1: Brute Force - Repeated Evaluation
// Time: O(n²)
// Auxiliary Space: O(n)
// --------------------------------------------------

function evalRPNBrute(tokens) {
  const expression = [...tokens];

  while (expression.length > 1) {
    for (let i = 0; i < expression.length; i++) {
      const operator = expression[i];

      if (["+", "-", "*", "/"].includes(operator)) {
        const a = Number(expression[i - 2]);
        const b = Number(expression[i - 1]);

        let result;

        switch (operator) {
          case "+":
            result = a + b;
            break;
          case "-":
            result = a - b;
            break;
          case "*":
            result = a * b;
            break;
          case "/":
            result = Math.trunc(a / b);
            break;
        }

        expression.splice(i - 2, 3, String(result));
        break;
      }
    }
  }

  return Number(expression[0]);
}

// --------------------------------------------------
// Approach 2: Optimized - Stack
// Time: O(n)
// Auxiliary Space: O(n)
// --------------------------------------------------

function evalRPNOptimized(tokens) {
  const stack = [];

  for (const token of tokens) {
    if (!["+", "-", "*", "/"].includes(token)) {
      stack.push(Number(token));
      continue;
    }

    // Order matters: second operand is popped first
    const b = stack.pop();
    const a = stack.pop();

    let result;

    switch (token) {
      case "+":
        result = a + b;
        break;
      case "-":
        result = a - b;
        break;
      case "*":
        result = a * b;
        break;
      case "/":
        result = Math.trunc(a / b);
        break;
    }

    stack.push(result);
  }

  return stack.pop();
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Basic addition and multiplication",
    tokens: ["2", "1", "+", "3", "*"],
    expected: 9,
  },
  {
    name: "Basic division",
    tokens: ["4", "13", "5", "/", "+"],
    expected: 6,
  },
  {
    name: "Complex expression",
    tokens: [
      "10",
      "6",
      "9",
      "3",
      "+",
      "-11",
      "*",
      "/",
      "*",
      "17",
      "+",
      "5",
      "+",
    ],
    expected: 22,
  },
  {
    name: "Subtraction",
    tokens: ["5", "3", "-"],
    expected: 2,
  },
  {
    name: "Negative result",
    tokens: ["3", "5", "-"],
    expected: -2,
  },
  {
    name: "Division truncates toward zero",
    tokens: ["7", "-3", "/"],
    expected: -2,
  },
  {
    name: "Negative division",
    tokens: ["-7", "3", "/"],
    expected: -2,
  },
  {
    name: "Multiplication with negative number",
    tokens: ["-2", "3", "*"],
    expected: -6,
  },
  {
    name: "Single number",
    tokens: ["42"],
    expected: 42,
  },
  {
    name: "Multiple operations",
    tokens: ["2", "3", "+", "4", "*", "5", "-"],
    expected: 15,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map((test) => {
    const brute = evalRPNBrute(test.tokens);
    const optimized = evalRPNOptimized(test.tokens);

    const passed = brute === test.expected && optimized === test.expected;

    return {
      Test: test.name,
      Expected: test.expected,
      Brute: brute,
      Optimized: optimized,
      Status: passed ? "Passed" : "Failed",
    };
  });

  console.table(results);

  const passed = results.filter((result) => result.Status === "Passed").length;

  console.log(
    `Total: ${results.length} | Passed: ${passed} | Failed: ${results.length - passed}`,
  );
}

runTests();
