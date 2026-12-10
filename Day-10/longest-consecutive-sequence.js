/**
 * Longest Consecutive Sequence
 * LeetCode: 128
 *
 * Given an unsorted array of integers nums,
 * return the length of the longest consecutive
 * elements sequence.
 */

// Approach 1: Brute Force
// Time Complexity: O(n^2) average
// Auxiliary Space: O(1)

function longestConsecutiveBrute(nums) {
  let longest = 0;

  for (const num of nums) {
    let current = num;
    let length = 1;

    while (nums.includes(current + 1)) {
      current++;
      length++;
    }

    longest = Math.max(longest, length);
  }

  return longest;
}

// Approach 2: Hash Set + Sequence Starting Point
// Time Complexity: O(n) average
// Auxiliary Space: O(n)

function longestConsecutive(nums) {
  const numSet = new Set(nums);
  let longest = 0;

  for (const num of numSet) {
    // Only start counting from the beginning
    // of a consecutive sequence.
    if (!numSet.has(num - 1)) {
      let current = num;
      let length = 1;

      while (numSet.has(current + 1)) {
        current++;
        length++;
      }

      longest = Math.max(longest, length);
    }
  }

  return longest;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: [100, 4, 200, 1, 3, 2],
    expected: 4,
  },
  {
    name: "Example 2",
    input: [0, 3, 7, 2, 5, 8, 4, 6, 0, 1],
    expected: 9,
  },
  {
    name: "Example 3",
    input: [1, 0, 1, 2],
    expected: 3,
  },
  {
    name: "Empty array",
    input: [],
    expected: 0,
  },
  {
    name: "Single element",
    input: [5],
    expected: 1,
  },
  {
    name: "All consecutive",
    input: [1, 2, 3, 4, 5, 6],
    expected: 6,
  },
  {
    name: "No consecutive elements",
    input: [10, 30, 50, 70],
    expected: 1,
  },
  {
    name: "Negative numbers",
    input: [-5, -4, -3, -2, 10],
    expected: 4,
  },
  {
    name: "Duplicate values",
    input: [1, 2, 2, 3, 3, 4],
    expected: 4,
  },
  {
    name: "Multiple consecutive sequences",
    input: [1, 2, 10, 11, 12, 20, 21],
    expected: 3,
  },
  {
    name: "Large sequence with gaps",
    input: [5, 6, 7, 20, 21, 22, 23, 24],
    expected: 5,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = longestConsecutiveBrute(input);
    const optimizedResult = longestConsecutive(input);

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
