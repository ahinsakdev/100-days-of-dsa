/**
 * 3Sum Closest
 * LeetCode: 16
 *
 * Given an integer array nums and an integer target,
 * find three integers whose sum is closest to target.
 *
 * Return the sum of the three integers.
 */

// Approach 1: Brute Force
// Time Complexity: O(n^3)
// Auxiliary Space: O(1)

function threeSumClosestBrute(nums, target) {
  let closestSum = Infinity;

  for (let i = 0; i < nums.length - 2; i++) {
    for (let j = i + 1; j < nums.length - 1; j++) {
      for (let k = j + 1; k < nums.length; k++) {
        const sum = nums[i] + nums[j] + nums[k];

        if (Math.abs(sum - target) < Math.abs(closestSum - target)) {
          closestSum = sum;
        }

        if (sum === target) {
          return sum;
        }
      }
    }
  }

  return closestSum;
}

// Approach 2: Sorting + Two Pointers
// Time Complexity: O(n^2)
// Auxiliary Space: O(n) for copied input

function threeSumClosest(nums, target) {
  const arr = [...nums].sort((a, b) => a - b);

  let closestSum = arr[0] + arr[1] + arr[2];

  for (let i = 0; i < arr.length - 2; i++) {
    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (Math.abs(sum - target) < Math.abs(closestSum - target)) {
        closestSum = sum;
      }

      if (sum === target) {
        return sum;
      }

      if (sum < target) {
        left++;
      } else {
        right--;
      }
    }
  }

  return closestSum;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: { nums: [-1, 2, 1, -4], target: 1 },
    expected: 2,
  },
  {
    name: "Example 2",
    input: { nums: [0, 0, 0], target: 1 },
    expected: 0,
  },
  {
    name: "Exact target",
    input: { nums: [1, 2, 3, 4], target: 6 },
    expected: 6,
  },
  {
    name: "Negative target",
    input: { nums: [-5, -2, -1, 0, 3], target: -4 },
    expected: -4,
  },
  {
    name: "All negative numbers",
    input: { nums: [-8, -5, -3, -1], target: -10 },
    expected: -9,
  },
  {
    name: "All positive numbers",
    input: { nums: [2, 4, 6, 8], target: 20 },
    expected: 18,
  },
  {
    name: "Duplicate values",
    input: { nums: [1, 1, 1, 1], target: 5 },
    expected: 3,
  },
  {
    name: "Closest sum below target",
    input: { nums: [1, 2, 3, 4], target: 20 },
    expected: 9,
  },
  {
    name: "Closest sum above target",
    input: { nums: [1, 2, 3, 4], target: -10 },
    expected: 6,
  },
  {
    name: "Mixed positive and negative",
    input: { nums: [-4, -1, 1, 2, 5], target: 3 },
    expected: 3,
  },
];

// Normalize input objects so both approaches receive equivalent data.
function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = threeSumClosestBrute(input.nums, input.target);

    const optimizedResult = threeSumClosest(input.nums, input.target);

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
