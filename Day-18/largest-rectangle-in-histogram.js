/*
 * Problem: Largest Rectangle in Histogram
 * LeetCode: 84
 *
 * Given an array of bar heights, find the largest rectangular
 * area that can be formed inside the histogram.
 *
 * Approach 1: Brute Force
 * Time: O(n²) | Auxiliary Space: O(1)
 *
 * Approach 2: Monotonic Increasing Stack
 * Time: O(n) | Auxiliary Space: O(n)
 */

// ============================================================
// Approach 1: Brute Force
// ============================================================

function largestRectangleBruteForce(heights) {
  let maxArea = 0;

  for (let left = 0; left < heights.length; left++) {
    let minHeight = Infinity;

    for (let right = left; right < heights.length; right++) {
      minHeight = Math.min(minHeight, heights[right]);

      const width = right - left + 1;
      const area = minHeight * width;

      maxArea = Math.max(maxArea, area);
    }
  }

  return maxArea;
}

// ============================================================
// Approach 2: Optimized — Monotonic Increasing Stack
// ============================================================

function largestRectangleOptimized(heights) {
  const stack = [];
  let maxArea = 0;

  for (let i = 0; i <= heights.length; i++) {
    // A virtual zero-height bar flushes the remaining stack.
    const currentHeight = i === heights.length ? 0 : heights[i];

    while (
      stack.length > 0 &&
      currentHeight < heights[stack[stack.length - 1]]
    ) {
      const height = heights[stack.pop()];

      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;

      const area = height * width;

      maxArea = Math.max(maxArea, area);
    }

    stack.push(i);
  }

  return maxArea;
}

// ============================================================
// Test Cases
// ============================================================

const testCases = [
  {
    input: [2, 1, 5, 6, 2, 3],
    expected: 10,
  },
  {
    input: [2, 4],
    expected: 4,
  },
  {
    input: [2, 2, 2],
    expected: 6,
  },
  {
    input: [1, 2, 3, 4, 5],
    expected: 9,
  },
  {
    input: [5, 4, 3, 2, 1],
    expected: 9,
  },
  {
    input: [0],
    expected: 0,
  },
  {
    input: [],
    expected: 0,
  },
  {
    input: [4, 2, 0, 3, 2, 5],
    expected: 6,
  },
  {
    input: [1, 1],
    expected: 2,
  },
  {
    input: [6, 2, 5, 4, 5, 1, 6],
    expected: 12,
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
    const bruteResult = largestRectangleBruteForce(test.input);
    const optimizedResult = largestRectangleOptimized(test.input);

    const bruteStatus = bruteResult === test.expected ? "PASS" : "FAIL";

    const optimizedStatus = optimizedResult === test.expected ? "PASS" : "FAIL";

    if (bruteStatus === "PASS") bruteForcePassed++;
    if (optimizedStatus === "PASS") optimizedPassed++;

    results.push({
      Input: JSON.stringify(test.input),
      Expected: test.expected,
      "Brute Force": bruteResult,
      "Brute Status": bruteStatus,
      Optimized: optimizedResult,
      "Optimized Status": optimizedStatus,
    });
  }

  console.table(results);

  console.log("-----------------------------------");
  console.log(`Brute Force: ${bruteForcePassed}/${testCases.length} passed`);
  console.log(`Optimized: ${optimizedPassed}/${testCases.length} passed`);
  console.log(
    `Total: ${bruteForcePassed + optimizedPassed}/${testCases.length * 2} checks passed`,
  );
  console.log("-----------------------------------");
}

runTests();
