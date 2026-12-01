/**
 * ==========================================
 * DAY 02 - PROBLEM 01: SQUARES OF A SORTED ARRAY
 * ==========================================
 *
 * LeetCode: https://leetcode.com/problems/squares-of-a-sorted-array/
 * Difficulty: Easy
 * Topics: Array, Sorting, Two Pointers
 *
 * Problem:
 * Given an integer array nums sorted in non-decreasing
 * order, return an array of the squares of each number,
 * also sorted in non-decreasing order.
 *
 * ==========================================
 * APPROACH 1: BRUTE FORCE (SQUARE + SORT)
 * ==========================================
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 *
 * Intuition:
 * 1. Create a new array containing the square of each number.
 * 2. Sort the squared values in ascending order.
 *
 * JavaScript Note:
 * Array.prototype.sort() sorts values lexicographically
 * by default. Use (a, b) => a - b for numeric sorting.
 */

function sortedSquaresBruteForce(nums) {
  const squares = nums.map((num) => num * num);

  return squares.sort((a, b) => a - b);
}

/**
 * ==========================================
 * APPROACH 2: TWO POINTERS (OPTIMIZED)
 * ==========================================
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 *
 * Intuition:
 * The input array is already sorted.
 *
 * However, squaring negative numbers can change their
 * relative order.
 *
 * Example:
 * [-7, -3, 2, 3, 11]
 *
 * Squares:
 * [49, 9, 4, 9, 121]
 *
 * The largest square must come from either:
 * - The leftmost element (largest negative value).
 * - The rightmost element (largest positive value).
 *
 * Steps:
 * 1. Initialize left and right pointers.
 * 2. Compare the absolute values at both pointers.
 * 3. Place the larger square at the end of the result.
 * 4. Move the corresponding pointer.
 * 5. Continue until all positions are filled.
 *
 * Note:
 * We fill the result array from right to left because
 * we identify the largest square first.
 */

function sortedSquaresTwoPointers(nums) {
  const n = nums.length;
  const result = new Array(n);

  let left = 0;
  let right = n - 1;
  let position = n - 1;

  while (left <= right) {
    const leftSquare = nums[left] * nums[left];
    const rightSquare = nums[right] * nums[right];

    if (leftSquare > rightSquare) {
      result[position] = leftSquare;
      left++;
    } else {
      result[position] = rightSquare;
      right--;
    }

    position--;
  }

  return result;
}

/**
 * ==========================================
 * TEST CASES
 * ==========================================
 */

const testCases = [
  {
    nums: [-4, -1, 0, 3, 10],
    expected: [0, 1, 9, 16, 100],
  },
  {
    nums: [-7, -3, 2, 3, 11],
    expected: [4, 9, 9, 49, 121],
  },
  {
    nums: [-5, -3, -2, -1],
    expected: [1, 4, 9, 25],
  },
  {
    nums: [1, 2, 3, 4],
    expected: [1, 4, 9, 16],
  },
  {
    nums: [0],
    expected: [0],
  },
  {
    nums: [],
    expected: [],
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

  console.log("Brute Force:", sortedSquaresBruteForce(nums));

  console.log("Two Pointers:", sortedSquaresTwoPointers(nums));
}
