/**
 * Meeting Rooms II
 * LeetCode: 253
 *
 * Given an array of meeting time intervals,
 * return the minimum number of conference rooms required.
 */

// Approach 1: Brute Force
// Time Complexity: O(n^2)
// Auxiliary Space: O(1)

function minMeetingRoomsBrute(intervals) {
  let maxRooms = 0;

  for (const [start] of intervals) {
    let activeRooms = 0;

    for (const [meetingStart, meetingEnd] of intervals) {
      if (meetingStart <= start && meetingEnd > start) {
        activeRooms++;
      }
    }

    maxRooms = Math.max(maxRooms, activeRooms);
  }

  return maxRooms;
}

// Min Heap Implementation
class MinHeap {
  constructor() {
    this.heap = [];
  }

  get size() {
    return this.heap.length;
  }

  peek() {
    return this.heap[0];
  }

  push(value) {
    this.heap.push(value);
    this.bubbleUp(this.heap.length - 1);
  }

  pop() {
    if (this.heap.length === 0) {
      return undefined;
    }

    const min = this.heap[0];
    const last = this.heap.pop();

    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.bubbleDown(0);
    }

    return min;
  }

  bubbleUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (this.heap[parent] <= this.heap[index]) {
        break;
      }

      [this.heap[parent], this.heap[index]] = [
        this.heap[index],
        this.heap[parent],
      ];

      index = parent;
    }
  }

  bubbleDown(index) {
    const length = this.heap.length;

    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < length && this.heap[left] < this.heap[smallest]) {
        smallest = left;
      }

      if (right < length && this.heap[right] < this.heap[smallest]) {
        smallest = right;
      }

      if (smallest === index) {
        break;
      }

      [this.heap[index], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[index],
      ];

      index = smallest;
    }
  }
}

// Approach 2: Sorting + Min Heap
// Time Complexity: O(n log n)
// Auxiliary Space: O(n)

function minMeetingRooms(intervals) {
  if (intervals.length === 0) {
    return 0;
  }

  const sorted = intervals
    .map((interval) => [...interval])
    .sort((a, b) => a[0] - b[0]);

  const minHeap = new MinHeap();
  let maxRooms = 0;

  for (const [start, end] of sorted) {
    // Release every room whose meeting has ended.
    while (minHeap.size > 0 && minHeap.peek() <= start) {
      minHeap.pop();
    }

    // Allocate a room for the current meeting.
    minHeap.push(end);

    // Track the maximum number of rooms used simultaneously.
    maxRooms = Math.max(maxRooms, minHeap.size);
  }

  return maxRooms;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: [
      [0, 30],
      [5, 10],
      [15, 20],
    ],
    expected: 2,
  },
  {
    name: "Example 2",
    input: [
      [7, 10],
      [2, 4],
    ],
    expected: 1,
  },
  {
    name: "No meetings",
    input: [],
    expected: 0,
  },
  {
    name: "Single meeting",
    input: [[1, 5]],
    expected: 1,
  },
  {
    name: "All meetings overlap",
    input: [
      [1, 10],
      [2, 9],
      [3, 8],
      [4, 7],
    ],
    expected: 4,
  },
  {
    name: "No overlapping meetings",
    input: [
      [1, 2],
      [3, 4],
      [5, 6],
    ],
    expected: 1,
  },
  {
    name: "Touching boundaries",
    input: [
      [1, 5],
      [5, 10],
      [10, 15],
    ],
    expected: 1,
  },
  {
    name: "Same starting time",
    input: [
      [1, 5],
      [1, 6],
      [1, 7],
    ],
    expected: 3,
  },
  {
    name: "Nested intervals",
    input: [
      [1, 20],
      [2, 5],
      [3, 10],
      [11, 15],
    ],
    expected: 3,
  },
  {
    name: "Unsorted intervals",
    input: [
      [15, 20],
      [0, 30],
      [5, 10],
      [16, 25],
    ],
    expected: 3,
  },
  {
    name: "Multiple room reuse",
    input: [
      [1, 4],
      [2, 5],
      [5, 8],
      [6, 9],
    ],
    expected: 2,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = minMeetingRoomsBrute(input);
    const optimizedResult = minMeetingRooms(input);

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
