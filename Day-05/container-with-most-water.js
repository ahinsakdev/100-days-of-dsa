/**
 * ============================================================
 * Problem: Container With Most Water
 * LeetCode: https://leetcode.com/problems/container-with-most-water/
 * Difficulty: Medium
 * Topics: Array, Two Pointers, Greedy
 * ============================================================
 *
 * Problem:
 * Given an array of non-negative integers where each element
 * represents a vertical line, find two lines that together
 * with the x-axis form a container that holds the most water.
 *
 * Return the maximum amount of water the container can store.
 *
 * Formula:
 * Area = min(height[left], height[right]) * (right - left)
 *
 * ============================================================
 * APPROACH 1: BRUTE FORCE
 * ============================================================
 *
 * Intuition:
 * Check every possible pair of lines and calculate the area.
 * Keep track of the maximum area found.
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */

function maxAreaBruteForce(height) {
  let maxWater = 0;

  for (let left = 0; left < height.length; left++) {
    for (let right = left + 1; right < height.length; right++) {
      const width = right - left;

      const minHeight = Math.min(height[left], height[right]);

      const area = width * minHeight;

      maxWater = Math.max(maxWater, area);
    }
  }

  return maxWater;
}

/**
 * ============================================================
 * APPROACH 2: TWO POINTERS (OPTIMAL)
 * ============================================================
 *
 * Intuition:
 * Start with the widest possible container using two pointers.
 *
 * Calculate the current area, update the maximum, and move the
 * pointer at the shorter line.
 *
 * Why move the shorter line?
 * Moving the taller line cannot increase the limiting height,
 * while the width decreases. Moving the shorter line gives us
 * a chance to find a taller boundary.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

function maxArea(height) {
  let left = 0;
  let right = height.length - 1;

  let maxWater = 0;

  while (left < right) {
    const width = right - left;

    const minHeight = Math.min(height[left], height[right]);

    const area = width * minHeight;

    maxWater = Math.max(maxWater, area);

    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxWater;
}

/**
 * ============================================================
 * TEST CASES
 * ============================================================
 */

const testCases = [
  {
    input: [1, 8, 6, 2, 5, 4, 8, 3, 7],
    expected: 49,
  },
  {
    input: [1, 1],
    expected: 1,
  },
  {
    input: [1, 2, 1],
    expected: 2,
  },
  {
    input: [4, 3, 2, 1, 4],
    expected: 16,
  },
  {
    input: [1, 2, 4, 3],
    expected: 4,
  },
  {
    input: [2, 3, 4, 5, 18, 17, 6],
    expected: 17,
  },
];

/**
 * ============================================================
 * TEST RUNNER
 * ============================================================
 */

console.log("Container With Most Water");
console.log("=========================");

testCases.forEach(({ input, expected }, index) => {
  const bruteResult = maxAreaBruteForce(input);
  const optimalResult = maxArea(input);

  const passed = bruteResult === expected && optimalResult === expected;

  console.log(`Test ${index + 1}: ${passed ? "PASSED" : "FAILED"}`);
  console.log(`Input: ${JSON.stringify(input)}`);
  console.log(`Expected: ${expected}`);
  console.log(`Brute Force: ${bruteResult}`);
  console.log(`Two Pointers: ${optimalResult}`);
  console.log("-------------------------");
});
