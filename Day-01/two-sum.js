/**
 * ==========================================
 * DAY 01 - PROBLEM 01: TWO SUM
 * ==========================================
 *
 * LeetCode: https://leetcode.com/problems/two-sum/
 * Difficulty: Easy
 * Topics: Array, Hash Map, Two Pointers
 *
 * Problem:
 * Given an array of integers nums and an integer
 * target, return the indices of two numbers whose
 * sum equals target.
 *
 * ==========================================
 * APPROACH 1: BRUTE FORCE (NESTED LOOPS)
 * ==========================================
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 *
 * Intuition:
 * Check every possible pair of elements.
 * If their sum equals target, return their indices.
 */

function twoSumBruteForce(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}

/**
 * ==========================================
 * APPROACH 2: SORTING + TWO POINTERS
 * ==========================================
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 *
 * Intuition:
 * Sort the array while preserving original indices.
 *
 * Use two pointers:
 * - left: starts at the beginning.
 * - right: starts at the end.
 *
 * If sum === target: return original indices.
 * If sum < target: move left forward.
 * If sum > target: move right backward.
 *
 * Note:
 * We preserve original indices because sorting
 * changes the positions of array elements.
 */

function twoSumTwoPointers(nums, target) {
  const arr = nums.map((value, index) => ({
    value,
    index,
  }));

  arr.sort((a, b) => a.value - b.value);

  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left].value + arr[right].value;

    if (sum === target) {
      return [arr[left].index, arr[right].index];
    }

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}

/**
 * ==========================================
 * APPROACH 3: HASH MAP (OPTIMIZED)
 * ==========================================
 *
 * Time Complexity: O(n) average
 * Space Complexity: O(n)
 *
 * Intuition:
 * We need:
 *
 * nums[i] + nums[j] = target
 *
 * Therefore:
 *
 * complement = target - nums[i]
 *
 * Store previously visited numbers in a Map.
 *
 * Map:
 * Key   = Number
 * Value = Original index
 *
 * For every number:
 * 1. Calculate its complement.
 * 2. Check whether complement exists in Map.
 * 3. If found, return both indices.
 * 4. Otherwise, store current number and index.
 */

function twoSumHashMap(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
  }

  return [];
}

/**
 * ==========================================
 * TEST CASES
 * ==========================================
 */

const testCases = [
  {
    nums: [2, 7, 11, 15],
    target: 9,
    expected: [0, 1],
  },
  {
    nums: [3, 2, 4],
    target: 6,
    expected: [1, 2],
  },
  {
    nums: [3, 3],
    target: 6,
    expected: [0, 1],
  },
  {
    nums: [-1, -2, -3, -4, -5],
    target: -8,
    expected: [2, 4],
  },
];

/**
 * ==========================================
 * RUN ALL APPROACHES
 * ==========================================
 */

for (const test of testCases) {
  const { nums, target, expected } = test;

  console.log("\nInput:", nums, "Target:", target);
  console.log("Expected:", expected);

  console.log("Brute Force:", twoSumBruteForce(nums, target));
  console.log("Two Pointers:", twoSumTwoPointers(nums, target));
  console.log("Hash Map:", twoSumHashMap(nums, target));
}
