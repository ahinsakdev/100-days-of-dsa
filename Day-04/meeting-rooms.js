/**
 * ============================================================
 * DAY 04 - PROBLEM 01: MEETING ROOMS
 * ============================================================
 *
 * LeetCode: 252
 * Difficulty: Easy
 *
 * Problem Link:
 * https://leetcode.com/problems/meeting-rooms/
 *
 * Topics:
 * - Array
 * - Sorting
 * - Intervals
 *
 * ------------------------------------------------------------
 * PROBLEM STATEMENT
 * ------------------------------------------------------------
 *
 * Given an array of meeting time intervals where each interval
 * consists of a start time and an end time:
 *
 * intervals[i] = [start, end]
 *
 * Determine if a person could attend all meetings.
 *
 * Return true if a person can attend all meetings.
 * Return false if any two meetings overlap.
 *
 * IMPORTANT:
 * A meeting ending at time 10 and another starting at time 10
 * do NOT overlap.
 *
 * Example:
 *
 * Input:  [[0, 30], [5, 10], [15, 20]]
 * Output: false
 *
 * Input:  [[7, 10], [2, 4]]
 * Output: true
 *
 * ============================================================
 * APPROACH 1: BRUTE FORCE
 * ============================================================
 *
 * INTUITION:
 *
 * Compare every meeting with every other meeting.
 *
 * Two intervals overlap when:
 *
 * start1 < end2 && start2 < end1
 *
 * If any pair overlaps, return false.
 *
 * Otherwise, return true.
 *
 * TIME COMPLEXITY: O(n²)
 * SPACE COMPLEXITY: O(1) auxiliary space
 *
 * ============================================================
 */

function canAttendMeetingsBruteForce(intervals) {
  const n = intervals.length;

  // Compare every meeting with every other meeting.
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const [start1, end1] = intervals[i];
      const [start2, end2] = intervals[j];

      // Check whether the two intervals overlap.
      if (start1 < end2 && start2 < end1) {
        return false;
      }
    }
  }

  return true;
}

/**
 * ============================================================
 * APPROACH 2: SORTING + LINEAR SCAN
 * ============================================================
 *
 * INTUITION:
 *
 * Instead of comparing every meeting with every other meeting,
 * sort all meetings according to their starting times.
 *
 * After sorting, meetings are arranged chronologically.
 *
 * Now we only need to compare adjacent meetings.
 *
 * If the previous meeting ends after the current meeting
 * starts, the meetings overlap.
 *
 * Overlap condition:
 *
 * previousEnd > currentStart
 *
 * If this condition is true, return false.
 *
 * Otherwise, continue checking.
 *
 * NOTE:
 * We use [...intervals] to avoid modifying the original input.
 *
 * TIME COMPLEXITY:
 * Sorting: O(n log n)
 * Traversal: O(n)
 * Total: O(n log n)
 *
 * SPACE COMPLEXITY:
 * O(n) for the copied outer array.
 * O(1) auxiliary space for the scan, excluding sorting
 * implementation workspace and the copied array.
 *
 * ============================================================
 */

function canAttendMeetingsSorting(intervals) {
  // Create a copy so the original input remains unchanged.
  const sortedIntervals = [...intervals].sort((a, b) => a[0] - b[0]);

  // Compare every meeting with its previous meeting.
  for (let i = 1; i < sortedIntervals.length; i++) {
    const previousEnd = sortedIntervals[i - 1][1];
    const currentStart = sortedIntervals[i][0];

    // Overlap exists if the previous meeting ends
    // after the current meeting starts.
    if (previousEnd > currentStart) {
      return false;
    }
  }

  return true;
}

/**
 * ============================================================
 * TEST CASES
 * ============================================================
 */

const meetingRoomsTestCases = [
  {
    name: "Example 1 - Overlapping meetings",
    input: [
      [0, 30],
      [5, 10],
      [15, 20],
    ],
    expected: false,
  },
  {
    name: "Example 2 - Non-overlapping meetings",
    input: [
      [7, 10],
      [2, 4],
    ],
    expected: true,
  },
  {
    name: "Empty input",
    input: [],
    expected: true,
  },
  {
    name: "Single meeting",
    input: [[1, 5]],
    expected: true,
  },
  {
    name: "Meetings touching at endpoints",
    input: [
      [0, 5],
      [5, 10],
    ],
    expected: true,
  },
  {
    name: "Nested overlapping intervals",
    input: [
      [1, 10],
      [2, 3],
      [4, 5],
    ],
    expected: false,
  },
  {
    name: "Unsorted non-overlapping intervals",
    input: [
      [10, 20],
      [0, 5],
      [6, 9],
    ],
    expected: true,
  },
  {
    name: "Same starting times",
    input: [
      [1, 5],
      [1, 3],
    ],
    expected: false,
  },
  {
    name: "Multiple meetings with one conflict",
    input: [
      [1, 3],
      [4, 6],
      [5, 8],
      [9, 11],
    ],
    expected: false,
  },
];

/**
 * ============================================================
 * TEST RUNNER
 * ============================================================
 */

function runMeetingRoomsTests() {
  const approaches = [
    {
      name: "Brute Force",
      solve: canAttendMeetingsBruteForce,
    },
    {
      name: "Sorting + Linear Scan",
      solve: canAttendMeetingsSorting,
    },
  ];

  for (const approach of approaches) {
    console.log(`\n========================================`);
    console.log(`Testing: ${approach.name}`);
    console.log(`========================================`);

    let passed = 0;
    let failed = 0;

    for (const test of meetingRoomsTestCases) {
      const input = structuredClone(test.input);
      const result = approach.solve(input);

      const isPassed = result === test.expected;

      if (isPassed) {
        passed++;
        console.log(`PASS: ${test.name}`);
      } else {
        failed++;
        console.log(`FAIL: ${test.name}`);
        console.log("Expected:", test.expected);
        console.log("Received:", result);
      }
    }

    console.log("----------------------------------------");
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Total:  ${meetingRoomsTestCases.length}`);
  }
}

// Run all tests.
runMeetingRoomsTests();

/**
 * ============================================================
 * KEY TAKEAWAYS
 * ============================================================
 *
 * 1. Brute force checks every possible pair of intervals.
 *
 * 2. Sorting intervals by start time makes meetings
 *    chronological.
 *
 * 3. After sorting, checking adjacent intervals is enough.
 *
 * 4. Use strict comparison:
 *
 *    previousEnd > currentStart
 *
 *    NOT:
 *
 *    previousEnd >= currentStart
 *
 *    Because meetings touching at endpoints do not overlap.
 *
 * 5. Sorting + Linear Scan reduces time complexity from
 *    O(n²) to O(n log n).
 *
 * ============================================================
 */
