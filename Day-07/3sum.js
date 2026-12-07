/**
 * 3Sum
 * LeetCode: 15
 *
 * Given an integer array nums, return all unique triplets
 * [nums[i], nums[j], nums[k]] such that:
 *
 * i !== j, i !== k, j !== k
 * nums[i] + nums[j] + nums[k] === 0
 */

// Approach 1: Brute Force
// Time Complexity: O(n^3)
// Auxiliary Space: O(k), where k is the number of unique triplets

function threeSumBrute(nums) {
  const triplets = new Set();

  for (let i = 0; i < nums.length - 2; i++) {
    for (let j = i + 1; j < nums.length - 1; j++) {
      for (let k = j + 1; k < nums.length; k++) {
        if (nums[i] + nums[j] + nums[k] === 0) {
          const triplet = [nums[i], nums[j], nums[k]].sort((a, b) => a - b);

          triplets.add(JSON.stringify(triplet));
        }
      }
    }
  }

  return [...triplets].map((triplet) => JSON.parse(triplet));
}

// Approach 2: Sorting + Two Pointers
// Time Complexity: O(n^2)
// Auxiliary Space: O(n) for the copied input, plus sort implementation overhead

function threeSum(nums) {
  const arr = [...nums].sort((a, b) => a - b);
  const result = [];

  for (let i = 0; i < arr.length - 2; i++) {
    if (i > 0 && arr[i] === arr[i - 1]) {
      continue;
    }

    if (arr[i] > 0) {
      break;
    }

    let left = i + 1;
    let right = arr.length - 1;

    while (left < right) {
      const sum = arr[i] + arr[left] + arr[right];

      if (sum < 0) {
        left++;
      } else if (sum > 0) {
        right--;
      } else {
        result.push([arr[i], arr[left], arr[right]]);

        left++;
        right--;

        while (left < right && arr[left] === arr[left - 1]) {
          left++;
        }

        while (left < right && arr[right] === arr[right + 1]) {
          right--;
        }
      }
    }
  }

  return result;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: [-1, 0, 1, 2, -1, -4],
    expected: [
      [-1, -1, 2],
      [-1, 0, 1],
    ],
  },
  {
    name: "Example 2",
    input: [0, 1, 1],
    expected: [],
  },
  {
    name: "Example 3",
    input: [0, 0, 0],
    expected: [[0, 0, 0]],
  },
  {
    name: "Multiple duplicate values",
    input: [-2, 0, 0, 2, 2],
    expected: [[-2, 0, 2]],
  },
  {
    name: "No valid triplet",
    input: [1, 2, -2, -1],
    expected: [],
  },
  {
    name: "Empty array",
    input: [],
    expected: [],
  },
  {
    name: "Negative values",
    input: [-5, -3, -2, 0, 2, 3, 5],
    expected: [
      [-5, 0, 5],
      [-5, 2, 3],
      [-3, -2, 5],
      [-3, 0, 3],
      [-2, 0, 2],
    ],
  },
];

// Normalize triplets because output ordering is not significant.
function normalizeTriplets(triplets) {
  return triplets
    .map((triplet) => [...triplet].sort((a, b) => a - b))
    .map(JSON.stringify)
    .sort();
}

function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = threeSumBrute(input);
    const optimizedResult = threeSum(input);

    const normalizedExpected = JSON.stringify(normalizeTriplets(expected));

    const brutePassed =
      JSON.stringify(normalizeTriplets(bruteResult)) === normalizedExpected;

    const optimizedPassed =
      JSON.stringify(normalizeTriplets(optimizedResult)) === normalizedExpected;

    return {
      Test: name,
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
