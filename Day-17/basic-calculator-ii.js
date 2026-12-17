/*
 * Day 17 - Basic Calculator II
 *
 * Problem:
 * Evaluate a string expression containing +, -, *, / and spaces.
 * Multiplication and division have higher precedence.
 * Division truncates toward zero.
 *
 * Approach 1: Brute Force - Repeated Precedence Evaluation
 * Time: O(n²) - array splice operations can shift elements repeatedly.
 * Auxiliary Space: O(n)
 *
 * Approach 2: Optimized - Single Pass + Stack
 * Time: O(n)
 * Auxiliary Space: O(n)
 */

// --------------------------------------------------
// Approach 1: Brute Force - Repeated Precedence Evaluation
// --------------------------------------------------

function calculateBruteForce(s) {
  const tokens = s.match(/\d+|[+\-*/]/g);

  // First pass: evaluate multiplication and division.
  let i = 1;

  while (i < tokens.length) {
    const operator = tokens[i];

    if (operator === "*" || operator === "/") {
      const left = Number(tokens[i - 1]);
      const right = Number(tokens[i + 1]);

      const result = operator === "*" ? left * right : Math.trunc(left / right);

      // Replace: left, operator, right with result.
      tokens.splice(i - 1, 3, String(result));

      // Stay at the same position because the array changed.
      i = Math.max(1, i - 2);
    } else {
      i += 2;
    }
  }

  // Second pass: evaluate addition and subtraction.
  let result = Number(tokens[0]);

  for (let j = 1; j < tokens.length; j += 2) {
    const operator = tokens[j];
    const number = Number(tokens[j + 1]);

    if (operator === "+") {
      result += number;
    } else {
      result -= number;
    }
  }

  return result;
}

// --------------------------------------------------
// Approach 2: Optimized - Single Pass + Stack
// --------------------------------------------------

function calculateOptimized(s) {
  const stack = [];

  let number = 0;
  let previousOperator = "+";

  for (let i = 0; i <= s.length; i++) {
    const char = s[i];

    if (char >= "0" && char <= "9") {
      number = number * 10 + Number(char);
    }

    if ((char !== " " && !("0" <= char && char <= "9")) || i === s.length) {
      switch (previousOperator) {
        case "+":
          stack.push(number);
          break;

        case "-":
          stack.push(-number);
          break;

        case "*":
          stack.push(stack.pop() * number);
          break;

        case "/":
          stack.push(Math.trunc(stack.pop() / number));
          break;
      }

      previousOperator = char;
      number = 0;
    }
  }

  return stack.reduce((sum, value) => sum + value, 0);
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    input: "3+2*2",
    expected: 7,
  },
  {
    input: " 3/2 ",
    expected: 1,
  },
  {
    input: " 3+5 / 2 ",
    expected: 5,
  },
  {
    input: "14-3/2",
    expected: 13,
  },
  {
    input: "0-3/2",
    expected: -1,
  },
  {
    input: "1-1+1",
    expected: 1,
  },
  {
    input: "100000000/1/2",
    expected: 50000000,
  },
  {
    input: "42",
    expected: 42,
  },
  {
    input: "2*3+4*5",
    expected: 26,
  },
  {
    input: "10+20*3-6/2",
    expected: 67,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = [];

  let passed = 0;
  let failed = 0;

  testCases.forEach(({ input, expected }, index) => {
    const bruteResult = calculateBruteForce(input);
    const optimizedResult = calculateOptimized(input);

    const brutePassed = bruteResult === expected;
    const optimizedPassed = optimizedResult === expected;

    if (brutePassed && optimizedPassed) {
      passed++;
    } else {
      failed++;
    }

    results.push({
      Test: index + 1,
      Input: input,
      Expected: expected,
      Brute: bruteResult,
      Optimized: optimizedResult,
      Status: brutePassed && optimizedPassed ? "PASS" : "FAIL",
    });
  });

  console.table(results);

  console.log("\nTest Summary");
  console.log("Total:", testCases.length);
  console.log("Passed:", passed);
  console.log("Failed:", failed);
}

runTests();
