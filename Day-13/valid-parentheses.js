/**
 * Valid Parentheses
 * LeetCode: 20
 *
 * Determine whether the input string contains
 * correctly matched and properly ordered brackets.
 */

// Approach 1: Brute Force
// Time Complexity: O(n²)
// Auxiliary Space: O(n)

function isValidBrute(s) {
  let current = s;

  while (current.length > 0) {
    const previous = current;

    current = current.replace("()", "").replace("{}", "").replace("[]", "");

    if (current === previous) {
      return false;
    }
  }

  return true;
}

// Approach 2: Stack + Hash Map
// Time Complexity: O(n)
// Auxiliary Space: O(n)

function isValid(s) {
  const stack = [];

  const matchingBrackets = {
    ")": "(",
    "}": "{",
    "]": "[",
  };

  for (const char of s) {
    if (char === "(" || char === "{" || char === "[") {
      stack.push(char);
    } else {
      if (stack.length === 0) {
        return false;
      }

      const top = stack.pop();

      if (top !== matchingBrackets[char]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  { name: "Example 1", input: "()", expected: true },
  { name: "Example 2", input: "()[]{}", expected: true },
  { name: "Example 3", input: "(]", expected: false },
  { name: "Example 4", input: "([])", expected: true },
  { name: "Example 5", input: "([)]", expected: false },
  { name: "Nested brackets", input: "{[()]}", expected: true },
  { name: "Unclosed opening bracket", input: "((", expected: false },
  { name: "Unmatched closing bracket", input: ")", expected: false },
  { name: "Empty string", input: "", expected: true },
  { name: "Only opening brackets", input: "[{(", expected: false },
  { name: "Only closing brackets", input: ")]}", expected: false },
  { name: "Incorrect nesting", input: "{[(])}", expected: false },
  { name: "Deeply nested", input: "((((()))))", expected: true },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = isValidBrute(input);
    const optimizedResult = isValid(input);

    const brutePassed = bruteResult === expected;
    const optimizedPassed = optimizedResult === expected;

    return {
      Test: name,
      Expected: expected,
      Brute: brutePassed ? "PASS" : "FAIL",
      Optimized: optimizedPassed ? "PASS" : "FAIL",
      Status: brutePassed && optimizedPassed ? "PASS" : "FAIL",
    };
  });

  console.table(results);

  const passed = results.filter((test) => test.Status === "PASS").length;
  const failed = results.length - passed;

  console.log(
    `Total: ${results.length} | Passed: ${passed} | Failed: ${failed}`,
  );
}

runTests();
