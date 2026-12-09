/**
 * Contiguous Array
 * LeetCode: 525
 *
 * Given a binary array nums, return the maximum length of a
 * contiguous subarray with an equal number of 0 and 1.
 */

// Approach 1: Brute Force
// Time Complexity: O(n^2)
// Auxiliary Space: O(1)

function findMaxLengthBrute(nums) {
  let maxLength = 0;

  for (let i = 0; i < nums.length; i++) {
    let balance = 0;

    for (let j = i; j < nums.length; j++) {
      balance += nums[j] === 1 ? 1 : -1;

      if (balance === 0) {
        maxLength = Math.max(maxLength, j - i + 1);
      }
    }
  }

  return maxLength;
}

// Approach 2: Prefix Sum + Hash Map
// Time Complexity: O(n)
// Auxiliary Space: O(n)

function findMaxLength(nums) {
  const firstOccurrence = new Map([[0, -1]]);

  let balance = 0;
  let maxLength = 0;

  for (let i = 0; i < nums.length; i++) {
    balance += nums[i] === 1 ? 1 : -1;

    if (firstOccurrence.has(balance)) {
      maxLength = Math.max(maxLength, i - firstOccurrence.get(balance));
    } else {
      firstOccurrence.set(balance, i);
    }
  }

  return maxLength;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: [0, 1],
    expected: 2,
  },
  {
    name: "Example 2",
    input: [0, 1, 0],
    expected: 2,
  },
  {
    name: "Example 3",
    input: [0, 1, 0, 0, 1, 1, 0],
    expected: 6,
  },
  {
    name: "All zeros",
    input: [0, 0, 0, 0],
    expected: 0,
  },
  {
    name: "All ones",
    input: [1, 1, 1, 1],
    expected: 0,
  },
  {
    name: "Entire array is balanced",
    input: [0, 1, 0, 1, 0, 1],
    expected: 6,
  },
  {
    name: "Balanced subarray in the middle",
    input: [1, 1, 0, 0, 1],
    expected: 4,
  },
  {
    name: "Empty array",
    input: [],
    expected: 0,
  },
  {
    name: "Single element",
    input: [0],
    expected: 0,
  },
  {
    name: "Longest balanced subarray at the end",
    input: [1, 1, 1, 0, 0, 0],
    expected: 6,
  },
];

function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = findMaxLengthBrute(input);
    const optimizedResult = findMaxLength(input);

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
