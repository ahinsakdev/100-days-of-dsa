/**
 * Merge Intervals
 * LeetCode: 56
 *
 * Given an array of intervals where intervals[i] = [starti, endi],
 * merge all overlapping intervals and return an array of the
 * non-overlapping intervals that cover all the intervals in the input.
 */

// Approach 1: Brute Force
// Time Complexity: O(n^2)
// Auxiliary Space: O(n) for the copied intervals and result

function mergeBrute(intervals) {
  const remaining = intervals.map((interval) => [...interval]);
  const result = [];

  while (remaining.length > 0) {
    let [start, end] = remaining.shift();

    let merged = true;

    while (merged) {
      merged = false;

      for (let i = 0; i < remaining.length; i++) {
        const [currentStart, currentEnd] = remaining[i];

        if (currentStart <= end && currentEnd >= start) {
          start = Math.min(start, currentStart);
          end = Math.max(end, currentEnd);

          remaining.splice(i, 1);

          merged = true;
          break;
        }
      }
    }

    result.push([start, end]);
  }

  return result.sort((a, b) => a[0] - b[0]);
}

// Approach 2: Sorting + Greedy
// Time Complexity: O(n log n)
// Auxiliary Space: O(n) for the copied intervals and result

function merge(intervals) {
  if (intervals.length <= 1) {
    return intervals.map((interval) => [...interval]);
  }

  const sorted = intervals
    .map((interval) => [...interval])
    .sort((a, b) => a[0] - b[0]);

  const result = [[...sorted[0]]];

  for (let i = 1; i < sorted.length; i++) {
    const currentStart = sorted[i][0];
    const currentEnd = sorted[i][1];

    const lastMerged = result[result.length - 1];

    if (currentStart <= lastMerged[1]) {
      lastMerged[1] = Math.max(lastMerged[1], currentEnd);
    } else {
      result.push([...sorted[i]]);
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
    input: [
      [1, 3],
      [2, 6],
      [8, 10],
      [15, 18],
    ],
    expected: [
      [1, 6],
      [8, 10],
      [15, 18],
    ],
  },
  {
    name: "Example 2 - Touching boundaries",
    input: [
      [1, 4],
      [4, 5],
    ],
    expected: [[1, 5]],
  },
  {
    name: "No overlapping intervals",
    input: [
      [1, 2],
      [3, 4],
      [5, 6],
    ],
    expected: [
      [1, 2],
      [3, 4],
      [5, 6],
    ],
  },
  {
    name: "All intervals overlap",
    input: [
      [1, 5],
      [2, 6],
      [3, 7],
      [4, 8],
    ],
    expected: [[1, 8]],
  },
  {
    name: "One interval contains another",
    input: [
      [1, 10],
      [2, 5],
      [3, 7],
    ],
    expected: [[1, 10]],
  },
  {
    name: "Unsorted intervals",
    input: [
      [8, 10],
      [1, 3],
      [2, 6],
      [15, 18],
    ],
    expected: [
      [1, 6],
      [8, 10],
      [15, 18],
    ],
  },
  {
    name: "Single interval",
    input: [[1, 5]],
    expected: [[1, 5]],
  },
  {
    name: "Empty intervals",
    input: [],
    expected: [],
  },
  {
    name: "Nested intervals",
    input: [
      [1, 10],
      [2, 3],
      [4, 5],
      [6, 9],
    ],
    expected: [[1, 10]],
  },
  {
    name: "Multiple separate groups",
    input: [
      [1, 4],
      [2, 3],
      [6, 8],
      [7, 9],
      [12, 15],
    ],
    expected: [
      [1, 4],
      [6, 9],
      [12, 15],
    ],
  },
];

// Normalize intervals because output ordering is not significant.
function normalizeIntervals(intervals) {
  return intervals
    .map((interval) => [...interval])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .map(JSON.stringify);
}

function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = mergeBrute(input);
    const optimizedResult = merge(input);

    const normalizedExpected = JSON.stringify(normalizeIntervals(expected));

    const brutePassed =
      JSON.stringify(normalizeIntervals(bruteResult)) === normalizedExpected;

    const optimizedPassed =
      JSON.stringify(normalizeIntervals(optimizedResult)) ===
      normalizedExpected;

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
