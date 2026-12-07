/**
 * Insert Interval
 * LeetCode: 57
 *
 * Insert a new interval into a sorted list of non-overlapping
 * intervals and merge overlapping intervals.
 */

// Approach 1: Insert + Sort + Merge
// Time Complexity: O(n log n)
// Auxiliary Space: O(n)

function insertIntervalBrute(intervals, newInterval) {
  const allIntervals = [
    ...intervals.map(([start, end]) => [start, end]),
    [...newInterval],
  ];

  allIntervals.sort((a, b) => a[0] - b[0]);

  const merged = [];

  for (const [start, end] of allIntervals) {
    if (merged.length === 0 || merged[merged.length - 1][1] < start) {
      merged.push([start, end]);
    } else {
      merged[merged.length - 1][1] = Math.max(
        merged[merged.length - 1][1],
        end,
      );
    }
  }

  return merged;
}

// Approach 2: Three-Phase Linear Traversal
// Time Complexity: O(n)
// Auxiliary Space: O(1), excluding output

function insertInterval(intervals, newInterval) {
  const result = [];

  let i = 0;
  let [start, end] = newInterval;

  // Phase 1: Add intervals before the new interval.
  while (i < intervals.length && intervals[i][1] < start) {
    result.push([...intervals[i]]);
    i++;
  }

  // Phase 2: Merge overlapping intervals.
  while (i < intervals.length && intervals[i][0] <= end) {
    start = Math.min(start, intervals[i][0]);
    end = Math.max(end, intervals[i][1]);
    i++;
  }

  result.push([start, end]);

  // Phase 3: Add remaining intervals.
  while (i < intervals.length) {
    result.push([...intervals[i]]);
    i++;
  }

  return result;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    intervals: [
      [1, 3],
      [6, 9],
    ],
    newInterval: [2, 5],
    expected: [
      [1, 5],
      [6, 9],
    ],
  },
  {
    name: "Example 2",
    intervals: [
      [1, 2],
      [3, 5],
      [6, 7],
      [8, 10],
      [12, 16],
    ],
    newInterval: [4, 8],
    expected: [
      [1, 2],
      [3, 10],
      [12, 16],
    ],
  },
  {
    name: "Empty intervals",
    intervals: [],
    newInterval: [5, 7],
    expected: [[5, 7]],
  },
  {
    name: "Insert before all intervals",
    intervals: [
      [3, 5],
      [7, 9],
    ],
    newInterval: [1, 2],
    expected: [
      [1, 2],
      [3, 5],
      [7, 9],
    ],
  },
  {
    name: "Insert after all intervals",
    intervals: [
      [1, 2],
      [5, 7],
    ],
    newInterval: [8, 10],
    expected: [
      [1, 2],
      [5, 7],
      [8, 10],
    ],
  },
  {
    name: "New interval inside existing interval",
    intervals: [[1, 5]],
    newInterval: [2, 3],
    expected: [[1, 5]],
  },
  {
    name: "Merge touching boundaries",
    intervals: [
      [1, 2],
      [5, 7],
    ],
    newInterval: [2, 5],
    expected: [[1, 7]],
  },
  {
    name: "Merge multiple intervals",
    intervals: [
      [1, 3],
      [6, 9],
    ],
    newInterval: [2, 7],
    expected: [[1, 9]],
  },
  {
    name: "New interval contains all intervals",
    intervals: [
      [2, 3],
      [5, 7],
      [8, 10],
    ],
    newInterval: [1, 12],
    expected: [[1, 12]],
  },
];

// Compare nested interval arrays.
function areIntervalsEqual(actual, expected) {
  return JSON.stringify(actual) === JSON.stringify(expected);
}

function runTests() {
  const results = testCases.map(
    ({ name, intervals, newInterval, expected }) => {
      const bruteResult = insertIntervalBrute(intervals, newInterval);
      const optimizedResult = insertInterval(intervals, newInterval);

      const brutePassed = areIntervalsEqual(bruteResult, expected);
      const optimizedPassed = areIntervalsEqual(optimizedResult, expected);

      return {
        Test: name,
        Brute: brutePassed ? "PASS" : "FAIL",
        Optimized: optimizedPassed ? "PASS" : "FAIL",
        Status: brutePassed && optimizedPassed ? "PASS" : "FAIL",
      };
    },
  );

  console.table(results);

  const passed = results.filter((test) => test.Status === "PASS").length;
  const failed = results.length - passed;

  console.log(
    `Total: ${results.length} | Passed: ${passed} | Failed: ${failed}`,
  );
}

runTests();
