/**
 * Problem: Decode String
 * LeetCode: https://leetcode.com/problems/decode-string/
 * Difficulty: Medium
 * Topics: Stack, String, Recursion
 *
 * Pattern:
 * Decode nested expressions of the form k[encoded_string].
 *
 * Example:
 * "3[a2[c]]" => "accaccacc"
 */

// ============================================================
// Approach 1: Brute Force
// Time Complexity: O(n × m) worst case
// Auxiliary Space: O(m)
// n = encoded input length
// m = decoded output length
// ============================================================

function decodeStringBruteForce(s) {
  while (s.includes("]")) {
    const closeIndex = s.indexOf("]");
    const openIndex = s.lastIndexOf("[", closeIndex);

    let countStart = openIndex - 1;

    while (countStart >= 0 && /\d/.test(s[countStart])) {
      countStart--;
    }

    const count = Number(s.slice(countStart + 1, openIndex));

    const decoded = s.slice(openIndex + 1, closeIndex).repeat(count);

    s = s.slice(0, countStart + 1) + decoded + s.slice(closeIndex + 1);
  }

  return s;
}

// ============================================================
// Approach 2: Optimized Two Stacks
// Time Complexity: O(n + m)
// Auxiliary Space: O(n + m)
// n = encoded input length
// m = decoded output length
// ============================================================

function decodeString(s) {
  const countStack = [];
  const stringStack = [];

  let currentNumber = 0;
  let currentString = "";

  for (const char of s) {
    if (/\d/.test(char)) {
      // Support multi-digit repetition counts.
      currentNumber = currentNumber * 10 + Number(char);
    } else if (char === "[") {
      // Save the current decoding context.
      countStack.push(currentNumber);
      stringStack.push(currentString);

      currentNumber = 0;
      currentString = "";
    } else if (char === "]") {
      // Restore the previous decoding context.
      const repeatCount = countStack.pop();
      const previousString = stringStack.pop();

      currentString = previousString + currentString.repeat(repeatCount);
    } else {
      currentString += char;
    }
  }

  return currentString;
}

// ============================================================
// Test Cases
// ============================================================

const testCases = [
  {
    input: "3[a]",
    expected: "aaa",
  },
  {
    input: "3[a2[c]]",
    expected: "accaccacc",
  },
  {
    input: "2[abc]3[cd]ef",
    expected: "abcabccdcdcdef",
  },
  {
    input: "10[a]",
    expected: "aaaaaaaaaa",
  },
  {
    input: "a",
    expected: "a",
  },
  {
    input: "2[3[a]b]",
    expected: "aaabaaab",
  },
  {
    input: "abc3[cd]xyz",
    expected: "abccdcdcdxyz",
  },
  {
    input: "2[ab3[c]]",
    expected: "abcccabccc",
  },
];

// ============================================================
// Test Runner
// ============================================================

function runTests() {
  const approaches = [
    {
      name: "Brute Force",
      solve: decodeStringBruteForce,
    },
    {
      name: "Optimized Two Stacks",
      solve: decodeString,
    },
  ];

  const results = [];

  for (const approach of approaches) {
    for (let i = 0; i < testCases.length; i++) {
      const { input, expected } = testCases[i];

      const actual = approach.solve(input);

      const passed = actual === expected;

      results.push({
        Approach: approach.name,
        Test: i + 1,
        Input: input,
        Expected: expected,
        Actual: actual,
        Status: passed ? "PASS" : "FAIL",
      });
    }
  }

  console.table(results);

  const total = results.length;
  const passed = results.filter((result) => result.Status === "PASS").length;
  const failed = total - passed;

  console.log(`Total: ${total} | Passed: ${passed} | Failed: ${failed}`);
}

runTests();
