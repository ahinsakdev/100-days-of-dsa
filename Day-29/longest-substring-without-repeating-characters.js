/*
 * Day-29: Longest Substring Without Repeating Characters
 * LeetCode: https://leetcode.com/problems/longest-substring-without-repeating-characters/
 */

// ======================================================
// Approach 1: Brute Force
// ======================================================

function lengthOfLongestSubstringBrute(s) {
  let maxLength = 0;

  for (let i = 0; i < s.length; i++) {
    const seen = new Set();

    for (let j = i; j < s.length; j++) {
      const char = s[j];

      // Stop when a duplicate character is found.
      if (seen.has(char)) {
        break;
      }

      seen.add(char);

      // Update the maximum valid substring length.
      maxLength = Math.max(maxLength, j - i + 1);
    }
  }

  return maxLength;
}

// ======================================================
// Approach 2: Optimized - Sliding Window + Map
// ======================================================

function lengthOfLongestSubstringOptimized(s) {
  let left = 0;
  let maxLength = 0;

  // Stores each character's most recent index.
  const lastSeen = new Map();

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    // Move left only if the previous occurrence
    // is inside the current window.
    if (lastSeen.has(char) && lastSeen.get(char) >= left) {
      left = lastSeen.get(char) + 1;
    }

    // Update the latest index of this character.
    lastSeen.set(char, right);

    // Calculate the current window length.
    const windowLength = right - left + 1;

    maxLength = Math.max(maxLength, windowLength);
  }

  return maxLength;
}

// ======================================================
// Test Cases
// ======================================================

const testCases = [
  { input: "abcabcbb", expected: 3 },
  { input: "bbbbb", expected: 1 },
  { input: "pwwkew", expected: 3 },
  { input: "", expected: 0 },
  { input: "au", expected: 2 },
  { input: "dvdf", expected: 3 },
  { input: "abba", expected: 2 },
  { input: "tmmzuxt", expected: 5 },
  { input: "abcdef", expected: 6 },
  { input: "aab", expected: 2 },
];

// ======================================================
// Test Runner
// ======================================================

function runTests() {
  const results = [];

  for (const [index, test] of testCases.entries()) {
    const bruteResult = lengthOfLongestSubstringBrute(test.input);
    const optimizedResult = lengthOfLongestSubstringOptimized(test.input);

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
