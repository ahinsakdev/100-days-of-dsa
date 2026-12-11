/**
 * Non-Overlapping Intervals
 * LeetCode: 435
 *
 * Given an array of intervals,
 * return the minimum number of intervals
 * you need to remove to make the rest non-overlapping.
 */

// Approach 1: Brute Force
// Technique: Recursive Interval Selection
// Time Complexity: O(2^n)
// Auxiliary Space: O(n)

function eraseOverlapIntervalsBrute(intervals) {
  const sorted = intervals
    .map((interval) => [...interval])
    .sort((a, b) => a[0] - b[0]);

  let maxKept = 0;

  function backtrack(index, previousEnd, count) {
    if (index === sorted.length) {
      maxKept = Math.max(maxKept, count);
      return;
    }

    // Option 1: Skip the current interval.
    backtrack(index + 1, previousEnd, count);

    // Option 2: Keep the current interval if non-overlapping.
    if (count === 0 || sorted[index][0] >= previousEnd) {
      backtrack(index + 1, sorted[index][1], count + 1);
    }
  }

  backtrack(0, -Infinity, 0);

  return intervals.length - maxKept;
}

// Approach 2: Greedy + Sorting by End Time
// Time Complexity: O(n log n)
// Auxiliary Space: O(n) for copied input

function eraseOverlapIntervals(intervals) {
  if (intervals.length === 0) {
    return 0;
  }

  const sorted = intervals
    .map((interval) => [...interval])
    .sort((a, b) => a[1] - b[1]);

  let removals = 0;
  let previousEnd = -Infinity;

  for (const [start, end] of sorted) {
    if (start >= previousEnd) {
      // Keep the interval with the earliest ending time.
      previousEnd = end;
    } else {
      // Remove the overlapping interval.
      removals++;
    }
  }

  return removals;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: [
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
    ],
    expected: 1,
  },
  {
    name: "Example 2",
    input: [
      [1, 2],
      [1, 2],
      [1, 2],
    ],
    expected: 2,
  },
  {
    name: "Example 3",
    input: [
      [1, 2],
      [2, 3],
    ],
    expected: 0,
  },
  {
    name: "No intervals",
    input: [],
    expected: 0,
  },
  {
    name: "Single interval",
    input: [[1, 5]],
    expected: 0,
  },
  {
    name: "All intervals overlap",
    input: [
      [1, 10],
      [2, 9],
      [3, 8],
      [4, 7],
    ],
    expected: 3,
  },
  {
    name: "No overlapping intervals",
    input: [
      [1, 2],
      [3, 4],
      [5, 6],
    ],
    expected: 0,
  },
  {
    name: "Touching boundaries",
    input: [
      [1, 5],
      [5, 10],
      [10, 15],
    ],
    expected: 0,
  },
  {
    name: "Nested intervals",
    input: [
      [1, 20],
      [2, 5],
      [3, 10],
      [11, 15],
    ],
    expected: 2,
  },
  {
    name: "Unsorted intervals",
    input: [
      [5, 7],
      [1, 3],
      [2, 4],
      [8, 10],
    ],
    expected: 1,
  },
  {
    name: "Intervals with same ending time",
    input: [
      [1, 3],
      [2, 3],
      [3, 5],
    ],
    expected: 1,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = eraseOverlapIntervalsBrute(input);
    const optimizedResult = eraseOverlapIntervals(input);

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
