/**
 * ============================================================
 * Problem: Sort Colors
 * LeetCode: https://leetcode.com/problems/sort-colors/
 * Difficulty: Medium
 * Topics: Array, Two Pointers, Sorting
 * ============================================================
 *
 * Problem:
 * Given an array nums containing only 0, 1, and 2,
 * sort the array in-place so that objects of the same
 * color are adjacent, with the order 0, 1, 2.
 *
 * Do not use the built-in sorting function.
 *
 * ============================================================
 * APPROACH 1: BUILT-IN SORTING
 * ============================================================
 *
 * Time Complexity: Typically O(n log n)
 * Space Complexity: Implementation-dependent
 *
 * This is a simple practical solution, but it does not
 * satisfy the intended algorithmic challenge.
 */

function sortColorsBuiltIn(nums) {
  nums.sort((a, b) => a - b);
}

/**
 * ============================================================
 * APPROACH 2: COUNTING SORT
 * ============================================================
 *
 * Intuition:
 * Count the occurrences of 0, 1, and 2.
 * Rewrite the original array using those counts.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 *
 * Two passes:
 * 1. Count occurrences.
 * 2. Rewrite the array.
 */

function sortColorsCounting(nums) {
  let count0 = 0;
  let count1 = 0;
  let count2 = 0;

  for (const num of nums) {
    if (num === 0) {
      count0++;
    } else if (num === 1) {
      count1++;
    } else {
      count2++;
    }
  }

  let index = 0;

  while (count0 > 0) {
    nums[index++] = 0;
    count0--;
  }

  while (count1 > 0) {
    nums[index++] = 1;
    count1--;
  }

  while (count2 > 0) {
    nums[index++] = 2;
    count2--;
  }
}

/**
 * ============================================================
 * APPROACH 3: DUTCH NATIONAL FLAG (OPTIMAL)
 * ============================================================
 *
 * Intuition:
 * Divide the array into three regions using three pointers:
 *
 * low  -> boundary of the 0 region
 * mid  -> current element being examined
 * high -> boundary of the 2 region
 *
 * Rules:
 *
 * If nums[mid] === 0:
 *   Swap low and mid.
 *   Increment low and mid.
 *
 * If nums[mid] === 1:
 *   Increment mid.
 *
 * If nums[mid] === 2:
 *   Swap mid and high.
 *   Decrement high.
 *   Do NOT increment mid because the swapped element
 *   has not been examined yet.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

function sortColors(nums) {
  let low = 0;
  let mid = 0;
  let high = nums.length - 1;

  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];

      low++;
      mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];

      high--;
    }
  }
}

/**
 * ============================================================
 * TEST CASES
 * ============================================================
 */

const testCases = [
  {
    input: [2, 0, 2, 1, 1, 0],
    expected: [0, 0, 1, 1, 2, 2],
  },
  {
    input: [2, 0, 1],
    expected: [0, 1, 2],
  },
  {
    input: [0],
    expected: [0],
  },
  {
    input: [1],
    expected: [1],
  },
  {
    input: [2, 2, 2, 2],
    expected: [2, 2, 2, 2],
  },
  {
    input: [0, 0, 0, 0],
    expected: [0, 0, 0, 0],
  },
  {
    input: [1, 1, 1, 1],
    expected: [1, 1, 1, 1],
  },
  {
    input: [2, 1, 0],
    expected: [0, 1, 2],
  },
  {
    input: [0, 2, 1, 0, 2, 1],
    expected: [0, 0, 1, 1, 2, 2],
  },
  {
    input: [],
    expected: [],
  },
];

/**
 * ============================================================
 * TEST RUNNER
 * ============================================================
 */

console.log("Sort Colors");
console.log("===========");

testCases.forEach(({ input, expected }, index) => {
  const countingInput = [...input];
  const optimalInput = [...input];

  sortColorsCounting(countingInput);
  sortColors(optimalInput);

  const passed =
    JSON.stringify(countingInput) === JSON.stringify(expected) &&
    JSON.stringify(optimalInput) === JSON.stringify(expected);

  console.log(`Test ${index + 1}: ${passed ? "PASSED" : "FAILED"}`);
  console.log(`Input: ${JSON.stringify(input)}`);
  console.log(`Expected: ${JSON.stringify(expected)}`);
  console.log(`Counting Sort: ${JSON.stringify(countingInput)}`);
  console.log(`Dutch National Flag: ${JSON.stringify(optimalInput)}`);
  console.log("---------------------------");
});
