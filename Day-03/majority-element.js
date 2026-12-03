/*
 * ============================================================
 * DAY 03 - PROBLEM 02
 * MAJORITY ELEMENT
 * ============================================================
 *
 * LeetCode: https://leetcode.com/problems/majority-element/
 * Difficulty: Easy
 * Topics: Array, Hash Map, Sorting, Divide and Conquer,
 *         Boyer-Moore Voting Algorithm
 *
 * PROBLEM:
 * Given an array nums of size n, return the majority element.
 *
 * The majority element is the element that appears more
 * than floor(n / 2) times.
 *
 * You may assume that the majority element always exists.
 *
 * Example 1:
 * Input:  [3, 2, 3]
 * Output: 3
 *
 * Example 2:
 * Input:  [2, 2, 1, 1, 1, 2, 2]
 * Output: 2
 *
 * ============================================================
 * APPROACH 1: BRUTE FORCE
 * ============================================================
 *
 * INTUITION:
 * Count the frequency of every element.
 *
 * For each element:
 * - Traverse the array.
 * - Count how many times that element appears.
 * - If its frequency is greater than n / 2, return it.
 *
 * TIME COMPLEXITY: O(n^2)
 * SPACE COMPLEXITY: O(1)
 */

function majorityElementBruteForce(nums) {
  const n = nums.length;

  for (let i = 0; i < n; i++) {
    let count = 0;

    for (let j = 0; j < n; j++) {
      if (nums[i] === nums[j]) {
        count++;
      }
    }

    if (count > n / 2) {
      return nums[i];
    }
  }

  return undefined;
}

/*
 * ============================================================
 * APPROACH 2: HASH MAP
 * ============================================================
 *
 * INTUITION:
 * Use a Hash Map to store the frequency of each element.
 *
 * Map structure:
 *
 * element -> frequency
 *
 * Traverse the array:
 * - Increase the frequency of the current element.
 * - Check whether its frequency is greater than n / 2.
 * - If yes, return that element immediately.
 *
 * TIME COMPLEXITY: O(n) average
 * SPACE COMPLEXITY: O(n)
 */

function majorityElementHashMap(nums) {
  const frequencyMap = new Map();
  const n = nums.length;

  for (const num of nums) {
    const count = (frequencyMap.get(num) || 0) + 1;

    frequencyMap.set(num, count);

    if (count > n / 2) {
      return num;
    }
  }

  return undefined;
}

/*
 * ============================================================
 * APPROACH 3: SORTING
 * ============================================================
 *
 * INTUITION:
 * Sort the array in ascending order.
 *
 * Since the majority element appears more than n / 2 times,
 * it must occupy the middle position of the sorted array.
 *
 * Therefore:
 *
 * majority element = sorted[Math.floor(n / 2)]
 *
 * We create a copy so that the original array is unchanged.
 *
 * TIME COMPLEXITY: O(n log n)
 * SPACE COMPLEXITY: O(n) for the copied array,
 *                   plus sorting implementation workspace.
 */

function majorityElementSorting(nums) {
  const sorted = [...nums].sort((a, b) => a - b);

  const middleIndex = Math.floor(sorted.length / 2);

  return sorted[middleIndex];
}

/*
 * ============================================================
 * APPROACH 4: BOYER-MOORE VOTING ALGORITHM
 * ============================================================
 *
 * INTUITION:
 * Imagine that every occurrence of a different element
 * cancels out one occurrence of the current candidate.
 *
 * The majority element appears more than all other elements
 * combined.
 *
 * Therefore, even after cancelling different elements
 * against each other, the majority element will survive.
 *
 * Maintain two variables:
 *
 * 1. candidate:
 *    The current potential majority element.
 *
 * 2. count:
 *    The current voting balance.
 *
 * RULES:
 *
 * - If count === 0, select the current number as candidate.
 * - If current number equals candidate, increment count.
 * - Otherwise, decrement count.
 *
 * At the end, candidate is the majority element.
 *
 * This works because the problem guarantees that a majority
 * element always exists.
 *
 * TIME COMPLEXITY: O(n)
 * SPACE COMPLEXITY: O(1)
 */

function majorityElementBoyerMoore(nums) {
  let candidate = null;
  let count = 0;

  for (const num of nums) {
    if (count === 0) {
      candidate = num;
    }

    if (num === candidate) {
      count++;
    } else {
      count--;
    }
  }

  return candidate;
}

/*
 * ============================================================
 * OPTIONAL: BOYER-MOORE WITH VERIFICATION
 * ============================================================
 *
 * If the problem does NOT guarantee that a majority element
 * exists, we must verify the final candidate.
 *
 * Return undefined if no majority element exists.
 *
 * TIME COMPLEXITY: O(n)
 * SPACE COMPLEXITY: O(1)
 */

function majorityElementWithVerification(nums) {
  let candidate = null;
  let count = 0;

  // First pass: find a potential candidate.
  for (const num of nums) {
    if (count === 0) {
      candidate = num;
    }

    if (num === candidate) {
      count++;
    } else {
      count--;
    }
  }

  // Second pass: verify the candidate.
  let frequency = 0;

  for (const num of nums) {
    if (num === candidate) {
      frequency++;
    }
  }

  return frequency > nums.length / 2 ? candidate : undefined;
}

/*
 * ============================================================
 * TEST CASES
 * ============================================================
 */

const testCases = [
  {
    input: [3, 2, 3],
    expected: 3,
  },
  {
    input: [2, 2, 1, 1, 1, 2, 2],
    expected: 2,
  },
  {
    input: [3, 3, 4],
    expected: 3,
  },
  {
    input: [1],
    expected: 1,
  },
  {
    input: [5, 5, 5, 5, 2, 2, 5],
    expected: 5,
  },
  {
    input: [1, 2, 1, 1, 3, 1, 1],
    expected: 1,
  },
  {
    input: [-1, -1, -1, 2, 3],
    expected: -1,
  },
  {
    input: [7, 7, 7, 7, 2, 2, 2],
    expected: 7,
  },
];

/*
 * ============================================================
 * TEST RUNNER
 * ============================================================
 */

function runTests() {
  console.log("\n==============================================");
  console.log("MAJORITY ELEMENT - TEST RESULTS");
  console.log("==============================================");

  testCases.forEach((test, index) => {
    const { input, expected } = test;

    const bruteResult = majorityElementBruteForce(input);
    const hashMapResult = majorityElementHashMap(input);
    const sortingResult = majorityElementSorting(input);
    const boyerMooreResult = majorityElementBoyerMoore(input);
    const verifiedResult = majorityElementWithVerification(input);

    console.log(`\nTest Case ${index + 1}`);
    console.log("Input:       ", JSON.stringify(input));
    console.log("Expected:    ", expected);
    console.log("Brute Force: ", bruteResult);
    console.log("Hash Map:    ", hashMapResult);
    console.log("Sorting:     ", sortingResult);
    console.log("Boyer-Moore: ", boyerMooreResult);
    console.log("Verified:    ", verifiedResult);

    const passed =
      bruteResult === expected &&
      hashMapResult === expected &&
      sortingResult === expected &&
      boyerMooreResult === expected &&
      verifiedResult === expected;

    console.log("Status:      ", passed ? "PASSED" : "FAILED");
  });

  console.log("\n==============================================");
}

runTests();

/*
 * ============================================================
 * APPROACH COMPARISON
 * ============================================================
 *
 * Approach                  Time          Space
 * ------------------------------------------------
 * Brute Force               O(n^2)        O(1)
 * Hash Map                  O(n) avg      O(n)
 * Sorting                   O(n log n)    O(n)
 * Boyer-Moore               O(n)          O(1)
 *
 * ============================================================
 * KEY TAKEAWAYS
 * ============================================================
 *
 * BEST TIME TO BUY AND SELL STOCK:
 *
 * - Brute force explores every possible transaction.
 * - Greedy maintains the minimum price seen so far.
 * - DP tracks the best profit up to each day.
 * - Greedy is the most space-efficient solution.
 *
 * MAJORITY ELEMENT:
 *
 * - Brute force counts occurrences repeatedly.
 * - Hash Map stores element frequencies.
 * - Sorting places the majority element at the middle.
 * - Boyer-Moore finds the majority in O(n) time and O(1)
 *   extra space.
 *
 * ============================================================
 */
