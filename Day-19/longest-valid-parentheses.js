/*
 * Day 19 - Problem 2: Longest Valid Parentheses
 * LeetCode 32 - Hard
 *
 * Approach 1: Brute Force
 * Time: O(n^3)
 * Auxiliary Space: O(n)
 *
 * Approach 2: Optimized Stack
 * Time: O(n)
 * Auxiliary Space: O(n)
 */

// ============================================================
// APPROACH 1: BRUTE FORCE
// Generate Substrings + Validate
// ============================================================

function longestValidParenthesesBrute(s) {
  let maxLength = 0;

  function isValid(start, end) {
    let balance = 0;

    for (let i = start; i < end; i++) {
      if (s[i] === "(") {
        balance++;
      } else {
        balance--;
      }

      // More closing brackets than opening brackets.
      if (balance < 0) {
        return false;
      }
    }

    return balance === 0;
  }

  for (let start = 0; start < s.length; start++) {
    for (let end = start + 2; end <= s.length; end += 2) {
      const length = end - start;

      if (length <= maxLength) continue;

      if (isValid(start, end)) {
        maxLength = length;
      }
    }
  }

  return maxLength;
}

// ============================================================
// APPROACH 2: OPTIMIZED
// Stack of Indices
// ============================================================

function longestValidParenthesesOptimized(s) {
  const stack = [-1];

  let maxLength = 0;

  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") {
      stack.push(i);
    } else {
      stack.pop();

      if (stack.length === 0) {
        // Reset invalid boundary.
        stack.push(i);
      } else {
        const currentLength = i - stack[stack.length - 1];

        maxLength = Math.max(maxLength, currentLength);
      }
    }
  }

  return maxLength;
}

// ============================================================
// TEST CASES
// ============================================================

const testCases = [
  {
    name: "LeetCode example 1",
    input: "(()",
    expected: 2,
  },
  {
    name: "LeetCode example 2",
    input: ")()())",
    expected: 4,
  },
  {
    name: "Empty string",
    input: "",
    expected: 0,
  },
  {
    name: "All opening brackets",
    input: "((((",
    expected: 0,
  },
  {
    name: "All closing brackets",
    input: "))))",
    expected: 0,
  },
  {
    name: "Fully valid parentheses",
    input: "()()",
    expected: 4,
  },
  {
    name: "Nested parentheses",
    input: "((()))",
    expected: 6,
  },
  {
    name: "Multiple valid groups",
    input: "()(()",
    expected: 2,
  },
  {
    name: "Valid substring in middle",
    input: ")()()())",
    expected: 6,
  },
  {
    name: "Long valid substring",
    input: "()(())",
    expected: 6,
  },
];

// ============================================================
// TEST RUNNER
// ============================================================

function runTests() {
  const results = [];

  for (const test of testCases) {
    const brute = longestValidParenthesesBrute(test.input);

    const optimized = longestValidParenthesesOptimized(test.input);

    const bruteStatus = brute === test.expected ? "PASS" : "FAIL";

    const optimizedStatus = optimized === test.expected ? "PASS" : "FAIL";

    results.push({
      Test: test.name,
      Input: JSON.stringify(test.input),
      Expected: test.expected,
      Brute: brute,
      BruteStatus: bruteStatus,
      Optimized: optimized,
      OptimizedStatus: optimizedStatus,
      Status:
        bruteStatus === "PASS" && optimizedStatus === "PASS" ? "PASS" : "FAIL",
    });
  }

  console.table(results);

  const passed = results.filter((result) => result.Status === "PASS").length;

  console.log("-----------------------------------");
  console.log(`Brute Force: ${passed}/${results.length} tests checked`);

  const brutePassed = results.filter(
    (result) => result.BruteStatus === "PASS",
  ).length;

  const optimizedPassed = results.filter(
    (result) => result.OptimizedStatus === "PASS",
  ).length;

  console.log(`Brute Force Passed: ${brutePassed}/${results.length}`);

  console.log(`Optimized Passed: ${optimizedPassed}/${results.length}`);

  console.log(
    `Total: ${brutePassed + optimizedPassed}/${results.length * 2} checks passed`,
  );

  console.log("-----------------------------------");
}

runTests();
