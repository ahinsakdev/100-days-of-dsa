/**
 * Day 31 - Problem 2
 * Longest Repeating Character Replacement
 * LeetCode 424
 */

// ==========================================
// Approach 1: Brute Force
// ==========================================

function characterReplacementBrute(s, k) {
  let maxLength = 0;

  for (let left = 0; left < s.length; left++) {
    const frequency = new Array(26).fill(0);
    let maxFrequency = 0;

    for (let right = left; right < s.length; right++) {
      const index = s.charCodeAt(right) - 65;

      frequency[index]++;

      maxFrequency = Math.max(maxFrequency, frequency[index]);

      const windowLength = right - left + 1;
      const replacements = windowLength - maxFrequency;

      if (replacements <= k) {
        maxLength = Math.max(maxLength, windowLength);
      }
    }
  }

  return maxLength;
}

// ==========================================
// Approach 2: Optimized - Sliding Window
// ==========================================

function characterReplacementOptimized(s, k) {
  const frequency = new Array(26).fill(0);

  let left = 0;
  let maxFrequency = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    const index = s.charCodeAt(right) - 65;

    frequency[index]++;

    maxFrequency = Math.max(maxFrequency, frequency[index]);

    const windowLength = right - left + 1;

    if (windowLength - maxFrequency > k) {
      const leftIndex = s.charCodeAt(left) - 65;

      frequency[leftIndex]--;
      left++;
    }

    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

// ==========================================
// Test Runner
// ==========================================

function runTests() {
  const testCases = [
    {
      input: ["ABAB", 2],
      expected: 4,
    },
    {
      input: ["AABABBA", 1],
      expected: 4,
    },
    {
      input: ["AAAA", 0],
      expected: 4,
    },
    {
      input: ["ABCDE", 1],
      expected: 2,
    },
    {
      input: ["A", 0],
      expected: 1,
    },
    {
      input: ["AABBB", 2],
      expected: 5,
    },
    {
      input: ["ABBB", 2],
      expected: 4,
    },
    {
      input: ["ABCABC", 3],
      expected: 5,
    },
    {
      input: ["ABAA", 0],
      expected: 2,
    },
    {
      input: ["", 0],
      expected: 0,
    },
  ];

  const approaches = [
    {
      name: "Brute Force",
      fn: characterReplacementBrute,
    },
    {
      name: "Optimized",
      fn: characterReplacementOptimized,
    },
  ];

  for (const approach of approaches) {
    let passed = 0;

    console.log(`\n========== ${approach.name} ==========`);

    testCases.forEach((test, index) => {
      const actual = approach.fn(test.input[0], test.input[1]);

      const isPassed = actual === test.expected;

      if (isPassed) passed++;

      console.log({
        Test: index + 1,
        Input: test.input,
        Expected: test.expected,
        Actual: actual,
        Status: isPassed ? "PASS" : "FAIL",
      });
    });

    console.log(`\n${approach.name}: ${passed}/${testCases.length} passed`);
  }
}

runTests();
