/*
 * Day-29: String to Integer (atoi)
 * LeetCode: https://leetcode.com/problems/string-to-integer-atoi/
 */

const MAX = 2147483647;
const MIN = -2147483648;

// ======================================================
// Approach 1: Brute Force
// Extract digits, convert using BigInt, and clamp.
// ======================================================

function myAtoiBrute(s) {
  let i = 0;

  // Step 1: Skip leading whitespace.
  while (i < s.length && /\s/.test(s[i])) {
    i++;
  }

  // Step 2: Read optional sign.
  let sign = 1;

  if (s[i] === "-" || s[i] === "+") {
    sign = s[i] === "-" ? -1 : 1;
    i++;
  }

  // Step 3: Collect consecutive digits.
  let digits = "";

  while (i < s.length && s[i] >= "0" && s[i] <= "9") {
    digits += s[i];
    i++;
  }

  // Step 4: No digits found.
  if (digits.length === 0) {
    return 0;
  }

  // Step 5: Convert using BigInt.
  let result = BigInt(digits) * BigInt(sign);

  // Step 6: Clamp to 32-bit signed integer range.
  if (result > BigInt(MAX)) {
    return MAX;
  }

  if (result < BigInt(MIN)) {
    return MIN;
  }

  return Number(result);
}

// ======================================================
// Approach 2: Optimized - Single-pass Parsing
// ======================================================

function myAtoiOptimized(s) {
  let i = 0;
  let sign = 1;
  let result = 0;

  // Step 1: Skip leading whitespace.
  while (i < s.length && /\s/.test(s[i])) {
    i++;
  }

  // Step 2: Read optional sign.
  if (s[i] === "-" || s[i] === "+") {
    sign = s[i] === "-" ? -1 : 1;
    i++;
  }

  // Step 3: Set the maximum allowed magnitude.
  const limit = sign === 1 ? MAX : 2147483648;

  // Step 4: Process digits one by one.
  while (i < s.length) {
    const code = s.charCodeAt(i);

    // Stop at the first non-digit character.
    if (code < 48 || code > 57) {
      break;
    }

    const digit = code - 48;

    // Check overflow BEFORE updating the number.
    if (result > Math.floor((limit - digit) / 10)) {
      return sign * limit;
    }

    result = result * 10 + digit;

    i++;
  }

  return sign * result;
}

// ======================================================
// Test Cases
// ======================================================

const testCases = [
  { input: "42", expected: 42 },
  { input: " -042", expected: -42 },
  { input: "1337c0d3", expected: 1337 },
  { input: "0-1", expected: 0 },
  { input: "words and 987", expected: 0 },
  { input: "-91283472332", expected: MIN },
  { input: "91283472332", expected: MAX },
  { input: "+", expected: 0 },
  { input: "+1", expected: 1 },
  { input: "   +0 123", expected: 0 },
  { input: ".1", expected: 0 },
  { input: "00000-42a1234", expected: 0 },
  { input: "  0000000000012345678", expected: 12345678 },
  { input: "2147483647", expected: MAX },
  { input: "-2147483648", expected: MIN },
  { input: "2147483648", expected: MAX },
  { input: "-2147483649", expected: MIN },
  { input: "   ", expected: 0 },
  { input: "--12", expected: 0 },
  { input: "  +00000123abc", expected: 123 },
];

// ======================================================
// Test Runner
// ======================================================

function runTests() {
  const results = [];

  for (const [index, test] of testCases.entries()) {
    const bruteResult = myAtoiBrute(test.input);
    const optimizedResult = myAtoiOptimized(test.input);

    results.push({
      Test: index + 1,
      Input: JSON.stringify(test.input),
      Expected: test.expected,
      Brute: bruteResult,
      Optimized: optimizedResult,
      Status:
        bruteResult === test.expected && optimizedResult === test.expected
          ? "PASS"
          : "FAIL",
    });
  }

  console.table(results);

  const passed = results.filter((result) => result.Status === "PASS").length;

  console.log(`\nResults: ${passed}/${testCases.length} test cases passed.`);
}

runTests();
