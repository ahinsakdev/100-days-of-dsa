/**
 * ==========================================
 * DAY 01 - PROBLEM 02: CONTAINS DUPLICATE
 * ==========================================
 *
 * LeetCode: https://leetcode.com/problems/contains-duplicate/
 * Difficulty: Easy
 * Topics: Array, Hash Set, Sorting
 *
 * Problem:
 * Given an integer array nums, return true if any
 * value appears at least twice.
 *
 * Otherwise, return false.
 *
 * ==========================================
 * APPROACH 1: BRUTE FORCE (NESTED LOOPS)
 * ==========================================
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 *
 * Intuition:
 * Compare every element with all elements
 * appearing after it.
 *
 * If two elements are equal, a duplicate exists.
 */

function containsDuplicateBruteForce(nums) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }

  return false;
}

/**
 * ==========================================
 * APPROACH 2: SORTING
 * ==========================================
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n) for copied array,
 * excluding sorting implementation internals.
 *
 * Intuition:
 * After sorting, duplicate elements will
 * always appear next to each other.
 *
 * Compare adjacent elements to detect duplicates.
 *
 * Note:
 * Use [...nums] to avoid modifying the original array.
 */

function containsDuplicateSorting(nums) {
  const arr = [...nums];

  arr.sort((a, b) => a - b);

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] === arr[i - 1]) {
      return true;
    }
  }

  return false;
}

/**
 * ==========================================
 * APPROACH 3: HASH SET (OPTIMIZED)
 * ==========================================
 *
 * Time Complexity: O(n) average
 * Space Complexity: O(n)
 *
 * Intuition:
 * A Set stores unique values.
 *
 * For every number:
 * 1. Check whether it already exists.
 * 2. If yes, return true.
 * 3. Otherwise, add it to the Set.
 *
 * If the loop completes, no duplicate exists.
 */

function containsDuplicateHashSet(nums) {
  const set = new Set();

  for (const num of nums) {
    if (set.has(num)) {
      return true;
    }

    set.add(num);
  }

  return false;
}

/**
 * ==========================================
 * APPROACH 4: SET SIZE (JAVASCRIPT ALTERNATIVE)
 * ==========================================
 *
 * Time Complexity: O(n) average
 * Space Complexity: O(n)
 *
 * Intuition:
 * Set automatically removes duplicate values.
 *
 * If Set size is smaller than the original
 * array length, duplicates must exist.
 */

function containsDuplicateSetSize(nums) {
  return new Set(nums).size !== nums.length;
}

/**
 * ==========================================
 * TEST CASES
 * ==========================================
 */

const testCases = [
  {
    nums: [1, 2, 3, 1],
    expected: true,
  },
  {
    nums: [1, 2, 3, 4],
    expected: false,
  },
  {
    nums: [1, 1, 1, 3, 3, 4],
    expected: true,
  },
  {
    nums: [0, 0],
    expected: true,
  },
  {
    nums: [],
    expected: false,
  },
  {
    nums: [-1, -2, -3, -1],
    expected: true,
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

  console.log("Brute Force:", containsDuplicateBruteForce(nums));

  console.log("Sorting:", containsDuplicateSorting(nums));

  console.log("Hash Set:", containsDuplicateHashSet(nums));

  console.log("Set Size:", containsDuplicateSetSize(nums));
}
