/**
 * ============================================================
 * Day 06 - Problem 2: Rotate Array
 * LeetCode: https://leetcode.com/problems/rotate-array/
 * Difficulty: Medium
 *
 * Problem:
 * Given an integer array nums, rotate the array to the right
 * by k steps, where k is non-negative.
 *
 * Example:
 * Input:  nums = [1,2,3,4,5,6,7], k = 3
 * Output: [5,6,7,1,2,3,4]
 *
 * Approaches:
 * 1. Brute Force - O(n * k) time, O(1) space
 * 2. Extra Array - O(n) time, O(n) space
 * 3. Reversal Algorithm - O(n) time, O(1) space
 * 4. Cyclic Replacement - O(n) time, O(1) space
 *
 * All implementations modify the original array in-place.
 * ============================================================
 */

// ============================================================
// APPROACH 1: BRUTE FORCE
// Time Complexity: O(n * k)
// Space Complexity: O(1)
// ============================================================

function rotateBruteForce(nums, k) {
  const n = nums.length;

  if (n === 0) return;

  k = k % n;

  // Rotate the array one step at a time.
  for (let i = 0; i < k; i++) {
    // Store the last element.
    const lastElement = nums[n - 1];

    // Shift all elements one position to the right.
    for (let j = n - 1; j > 0; j--) {
      nums[j] = nums[j - 1];
    }

    // Place the last element at the beginning.
    nums[0] = lastElement;
  }
}

// ============================================================
// APPROACH 2: EXTRA ARRAY
// Time Complexity: O(n)
// Space Complexity: O(n)
// ============================================================

function rotateExtraArray(nums, k) {
  const n = nums.length;

  if (n === 0) return;

  k = k % n;

  const result = new Array(n);

  // Calculate the destination index of every element.
  for (let i = 0; i < n; i++) {
    const newIndex = (i + k) % n;

    result[newIndex] = nums[i];
  }

  // Copy the rotated elements back into the original array.
  for (let i = 0; i < n; i++) {
    nums[i] = result[i];
  }
}

// ============================================================
// APPROACH 3: REVERSAL ALGORITHM (OPTIMAL)
// Time Complexity: O(n)
// Space Complexity: O(1)
// ============================================================

function rotateReversal(nums, k) {
  const n = nums.length;

  if (n === 0) return;

  k = k % n;

  // Helper function to reverse a section of the array.
  function reverse(left, right) {
    while (left < right) {
      [nums[left], nums[right]] = [nums[right], nums[left]];

      left++;
      right--;
    }
  }

  // Step 1: Reverse the entire array.
  reverse(0, n - 1);

  // Step 2: Reverse the first k elements.
  reverse(0, k - 1);

  // Step 3: Reverse the remaining elements.
  reverse(k, n - 1);
}

// ============================================================
// APPROACH 4: CYCLIC REPLACEMENT
// Time Complexity: O(n)
// Space Complexity: O(1)
// ============================================================

function rotateCyclic(nums, k) {
  const n = nums.length;

  if (n === 0) return;

  k = k % n;

  let moved = 0;

  // Continue until every element has been moved.
  for (let start = 0; moved < n; start++) {
    let current = start;

    // Save the starting element.
    let previous = nums[start];

    do {
      // Calculate the destination index.
      const next = (current + k) % n;

      // Save the element that will be overwritten.
      const temp = nums[next];

      // Move the previous element to its destination.
      nums[next] = previous;

      // Continue with the displaced element.
      previous = temp;

      current = next;
      moved++;
    } while (current !== start);
  }
}

// ============================================================
// TEST RUNNER
// ============================================================

const testCases = [
  {
    name: "Example 1: Rotate by 3",
    nums: [1, 2, 3, 4, 5, 6, 7],
    k: 3,
    expected: [5, 6, 7, 1, 2, 3, 4],
  },
  {
    name: "Example 2: Rotate by 2",
    nums: [-1, -100, 3, 99],
    k: 2,
    expected: [3, 99, -1, -100],
  },
  {
    name: "Zero rotations",
    nums: [1, 2, 3, 4, 5],
    k: 0,
    expected: [1, 2, 3, 4, 5],
  },
  {
    name: "Rotation equal to array length",
    nums: [1, 2, 3, 4, 5],
    k: 5,
    expected: [1, 2, 3, 4, 5],
  },
  {
    name: "Rotation greater than array length",
    nums: [1, 2, 3, 4, 5],
    k: 7,
    expected: [4, 5, 1, 2, 3],
  },
  {
    name: "Single element",
    nums: [1],
    k: 100,
    expected: [1],
  },
  {
    name: "Two elements",
    nums: [1, 2],
    k: 1,
    expected: [2, 1],
  },
  {
    name: "Negative numbers",
    nums: [-1, -2, -3, -4, -5],
    k: 2,
    expected: [-4, -5, -1, -2, -3],
  },
  {
    name: "Empty array",
    nums: [],
    k: 3,
    expected: [],
  },
  {
    name: "Array with one effective rotation",
    nums: [1, 2, 3, 4],
    k: 9,
    expected: [4, 1, 2, 3],
  },
];

// All implementations to test.
const approaches = [
  {
    name: "Brute Force",
    solve: rotateBruteForce,
  },
  {
    name: "Extra Array",
    solve: rotateExtraArray,
  },
  {
    name: "Reversal Algorithm",
    solve: rotateReversal,
  },
  {
    name: "Cyclic Replacement",
    solve: rotateCyclic,
  },
];

// Compare two arrays.
function arraysEqual(actual, expected) {
  return (
    actual.length === expected.length &&
    actual.every((value, index) => value === expected[index])
  );
}

// Execute all test cases for every approach.
function runTests() {
  let totalTests = 0;
  let passedTests = 0;

  console.log("======================================");
  console.log("       ROTATE ARRAY - TEST RESULTS");
  console.log("======================================");

  for (const approach of approaches) {
    console.log(`\nApproach: ${approach.name}`);
    console.log("--------------------------------------");

    for (const testCase of testCases) {
      // Give each implementation its own copy.
      const nums = [...testCase.nums];

      // Execute the solution.
      approach.solve(nums, testCase.k);

      const passed = arraysEqual(nums, testCase.expected);

      totalTests++;

      if (passed) {
        passedTests++;
      }

      console.log(`${passed ? "PASS" : "FAIL"} | ${testCase.name}`);

      if (!passed) {
        console.log("Expected:", testCase.expected);
        console.log("Actual:  ", nums);
      }
    }
  }

  console.log("\n======================================");
  console.log(`Total Tests: ${totalTests}`);
  console.log(`Passed:      ${passedTests}`);
  console.log(`Failed:      ${totalTests - passedTests}`);
  console.log("======================================");
}

runTests();

// ============================================================
// INTERVIEW NOTES
// ============================================================

/**
 * IMPORTANT OBSERVATIONS:
 *
 * 1. Always normalize k using k % n.
 *
 * 2. Right rotation destination:
 *    newIndex = (i + k) % n
 *
 * 3. Reversal algorithm:
 *    - Reverse the entire array.
 *    - Reverse the first k elements.
 *    - Reverse the remaining elements.
 *
 * 4. Cyclic replacement:
 *    - Each element moves to its destination.
 *    - Displaced elements are temporarily stored.
 *    - The number of independent cycles is gcd(n, k).
 *
 * INTERVIEW PREFERENCE:
 * Reversal Algorithm is usually the clearest optimal solution.
 */
