/**
 * Subarray Sum Equals K
 * LeetCode: 560
 *
 * Given an array of integers nums and an integer k,
 * return the total number of continuous subarrays
 * whose sum equals k.
 */

// Approach 1: Brute Force
// Time Complexity: O(n^2)
// Auxiliary Space: O(1)

function subarraySumBrute(nums, k) {
  let count = 0;

  for (let i = 0; i < nums.length; i++) {
    let sum = 0;

    for (let j = i; j < nums.length; j++) {
      sum += nums[j];

      if (sum === k) {
        count++;
      }
    }
  }

  return count;
}

// Approach 2: Prefix Sum + Hash Map
// Time Complexity: O(n) average
// Auxiliary Space: O(n)

function subarraySum(nums, k) {
  const prefixFrequency = new Map([[0, 1]]);

  let prefixSum = 0;
  let count = 0;

  for (const num of nums) {
    prefixSum += num;

    const requiredPrefix = prefixSum - k;

    if (prefixFrequency.has(requiredPrefix)) {
      count += prefixFrequency.get(requiredPrefix);
    }

    prefixFrequency.set(prefixSum, (prefixFrequency.get(prefixSum) || 0) + 1);
  }

  return count;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: [1, 1, 1],
    k: 2,
    expected: 2,
  },
  {
    name: "Example 2",
    input: [1, 2, 3],
    k: 3,
    expected: 2,
  },
  {
    name: "Negative numbers",
    input: [1, -1, 0],
    k: 0,
    expected: 3,
  },
  {
    name: "Multiple zero subarrays",
    input: [0, 0, 0],
    k: 0,
    expected: 6,
  },
  {
    name: "Negative target",
    input: [1, -1, 1, -1],
    k: -1,
    expected: 3,
  },
  {
    name: "No valid subarray",
    input: [1, 2, 3],
    k: 7,
    expected: 0,
  },
  {
    name: "Entire array matches target",
    input: [1, 2, 3, 4],
    k: 10,
    expected: 1,
  },
  {
    name: "Repeated prefix sums",
    input: [1, -1, 1, -1, 1],
    k: 1,
    expected: 6,
  },
  {
    name: "Empty array",
    input: [],
    k: 0,
    expected: 0,
  },
  {
    name: "Single element",
    input: [5],
    k: 5,
    expected: 1,
  },
  {
    name: "Single element does not match",
    input: [5],
    k: 3,
    expected: 0,
  },
];

function runTests() {
  const results = testCases.map(({ name, input, k, expected }) => {
    const bruteResult = subarraySumBrute(input, k);
    const optimizedResult = subarraySum(input, k);

    const brutePassed = bruteResult === expected;
    const optimizedPassed = optimizedResult === expected;

    return {
      Test: name,
      Expected: expected,
      Brute: brutePassed ? "PASS" : "FAIL",
      Optimized: optimizedPassed ? "PASS" : "FAIL",
      Status: brutePassed && optimizedPassed ? "PASS" : "FAIL",
    };
  });

  console.table(results);

  const passed = results.filter((test) => test.Status === "PASS").length;
  const failed = results.length - passed;

  console.log(
    `Total: ${results.length} | Passed: ${passed} | Failed: ${failed}`,
  );
}

runTests();
