/**
 * ==========================================
 * DAY 02 - PROBLEM 02: MOVE ZEROES
 * ==========================================
 *
 * LeetCode: https://leetcode.com/problems/move-zeroes/
 * Difficulty: Easy
 * Topics: Array, Two Pointers, In-place Algorithm
 *
 * Problem:
 * Given an integer array nums, move all zeroes to the
 * end of it while maintaining the relative order of
 * the non-zero elements.
 *
 * You must do this in-place without making a copy
 * of the array.
 *
 * ==========================================
 * APPROACH 1: BRUTE FORCE (EXTRA ARRAY)
 * ==========================================
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 *
 * Intuition:
 * 1. Create a new array.
 * 2. First, add all non-zero elements.
 * 3. Then, add zeroes until the array has its
 *    original length.
 * 4. Copy the result back into the original array.
 *
 * Note:
 * This approach is easy to understand but does not
 * satisfy the in-place O(1) extra space requirement.
 */

function moveZeroesBruteForce(nums) {
  const result = [];

  for (const num of nums) {
    if (num !== 0) {
      result.push(num);
    }
  }

  while (result.length < nums.length) {
    result.push(0);
  }

  for (let i = 0; i < nums.length; i++) {
    nums[i] = result[i];
  }

  return nums;
}

/**
 * ==========================================
 * APPROACH 2: TWO POINTERS (SWAPPING)
 * ==========================================
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 *
 * Intuition:
 * Use two pointers:
 *
 * - fast: scans every element.
 * - slow: tracks the next position where a non-zero
 *   element should be placed.
 *
 * Steps:
 * 1. Initialize slow = 0.
 * 2. Move fast through the array.
 * 3. Whenever nums[fast] is non-zero:
 *    - Swap nums[slow] and nums[fast].
 *    - Increment slow.
 * 4. Continue until the array is traversed.
 *
 * Why does it work?
 * Every non-zero element is moved to the next available
 * position, preserving its relative order.
 *
 * Zeroes naturally move towards the end.
 *
 * Note:
 * Avoid swapping an element with itself when slow === fast.
 */

function moveZeroesTwoPointers(nums) {
  let slow = 0;

  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      if (slow !== fast) {
        [nums[slow], nums[fast]] = [nums[fast], nums[slow]];
      }

      slow++;
    }
  }

  return nums;
}

/**
 * ==========================================
 * APPROACH 3: TWO POINTERS (OVERWRITE)
 * ==========================================
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 *
 * Intuition:
 * Instead of swapping, overwrite the array.
 *
 * Steps:
 * 1. Use a pointer to track the next position for
 *    a non-zero element.
 * 2. Traverse the array and copy every non-zero
 *    element to that position.
 * 3. Increment the position after each copy.
 * 4. Fill all remaining positions with zeroes.
 *
 * Advantage:
 * This approach avoids unnecessary swaps and makes
 * the compaction process straightforward.
 *
 * Note:
 * This modifies the original array in-place.
 */

function moveZeroesOverwrite(nums) {
  let position = 0;

  // Step 1: Move all non-zero elements to the front.
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      nums[position] = nums[i];
      position++;
    }
  }

  // Step 2: Fill the remaining positions with zeroes.
  while (position < nums.length) {
    nums[position] = 0;
    position++;
  }

  return nums;
}

/**
 * ==========================================
 * TEST CASES
 * ==========================================
 */

const testCases = [
  {
    nums: [0, 1, 0, 3, 12],
    expected: [1, 3, 12, 0, 0],
  },
  {
    nums: [0],
    expected: [0],
  },
  {
    nums: [1, 2, 3, 4],
    expected: [1, 2, 3, 4],
  },
  {
    nums: [0, 0, 0, 0],
    expected: [0, 0, 0, 0],
  },
  {
    nums: [1, 0, 2, 0, 3, 0, 4],
    expected: [1, 2, 3, 4, 0, 0, 0],
  },
  {
    nums: [0, 1, 0, 2, 0, 3],
    expected: [1, 2, 3, 0, 0, 0],
  },
];

/**
 * ==========================================
 * RUN ALL APPROACHES
 * ==========================================
 */

for (const test of testCases) {
  const { nums, expected } = test;

  console.log("\nInput:", nums);
  console.log("Expected:", expected);

  console.log("Brute Force:", moveZeroesBruteForce([...nums]));

  console.log("Two Pointers (Swapping):", moveZeroesTwoPointers([...nums]));

  console.log("Two Pointers (Overwrite):", moveZeroesOverwrite([...nums]));
}
