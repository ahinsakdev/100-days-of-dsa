/*
 * Day-27 | Problem 1: Valid Palindrome
 * Platform: LeetCode
 * Language: JavaScript
 *
 * Brute Force:
 * Time: O(n)
 * Auxiliary Space: O(n)
 *
 * Optimized:
 * Time: O(n)
 * Auxiliary Space: O(1)
 */

// --------------------------------------------------
// Approach 1: Brute Force
// Normalize, reverse and compare
// --------------------------------------------------

function isPalindromeBrute(s) {
  const normalized = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = normalized.split("").reverse().join("");

  return normalized === reversed;
}

// --------------------------------------------------
// Approach 2: Optimized
// Two Pointers
// --------------------------------------------------

function isPalindromeOptimized(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    const leftChar = s[left].toLowerCase();
    const rightChar = s[right].toLowerCase();

    if (!/[a-z0-9]/.test(leftChar)) {
      left++;
      continue;
    }

    if (!/[a-z0-9]/.test(rightChar)) {
      right--;
      continue;
    }

    if (leftChar !== rightChar) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  { input: "A man, a plan, a canal: Panama", expected: true },
  { input: "race a car", expected: false },
  { input: " ", expected: true },
  { input: "", expected: true },
  { input: "0P", expected: false },
  { input: "ab_a", expected: true },
  { input: "Madam", expected: true },
  { input: "No lemon, no melon", expected: true },
  { input: "12321", expected: true },
  { input: "12345", expected: false },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map(({ input, expected }, index) => {
    const brute = isPalindromeBrute(input);
    const optimized = isPalindromeOptimized(input);

    return {
      Test: index + 1,
      Input: JSON.stringify(input),
      Expected: expected,
      Brute: brute === expected ? "PASS" : "FAIL",
      Optimized: optimized === expected ? "PASS" : "FAIL",
    };
  });

  console.table(results);

  const brutePassed = results.filter((r) => r.Brute === "PASS").length;
  const optimizedPassed = results.filter((r) => r.Optimized === "PASS").length;

  console.log(`Brute Force: ${brutePassed}/10`);
  console.log(`Optimized: ${optimizedPassed}/10`);
  console.log(`Total: ${brutePassed + optimizedPassed}/20`);
}

runTests();
