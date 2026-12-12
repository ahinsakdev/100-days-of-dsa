/**
 * Employee Free Time
 * LeetCode: 759
 *
 * Find intervals during which all employees are free.
 *
 * Standalone representation: [start, end]
 * LeetCode representation: Interval objects with
 * .start and .end properties.
 */

// Helper functions support both representations.

function getStart(interval) {
  return Array.isArray(interval) ? interval[0] : interval.start;
}

function getEnd(interval) {
  return Array.isArray(interval) ? interval[1] : interval.end;
}

// Approach 1: Flatten + Sort + Find Gaps
// Time Complexity: O(N log N)
// Auxiliary Space: O(N)

function employeeFreeTimeBrute(schedule) {
  const intervals = schedule.flat();

  if (intervals.length === 0) {
    return [];
  }

  const sorted = intervals
    .map((interval) => [getStart(interval), getEnd(interval)])
    .sort((a, b) => a[0] - b[0]);

  const freeTime = [];
  let previousEnd = sorted[0][1];

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];

    if (start > previousEnd) {
      freeTime.push([previousEnd, start]);
    }

    previousEnd = Math.max(previousEnd, end);
  }

  return freeTime;
}

// Min Heap Implementation

class MinHeap {
  constructor(compare) {
    this.heap = [];
    this.compare = compare;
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
    if (this.size === 0) return undefined;

    const min = this.heap[0];
    const last = this.heap.pop();

    if (this.size > 0) {
      this.heap[0] = last;
      this.bubbleDown(0);
    }

    return min;
  }

  bubbleUp(index) {
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (this.compare(this.heap[parent], this.heap[index]) <= 0) {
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
    const length = this.size;

    while (true) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (
        left < length &&
        this.compare(this.heap[left], this.heap[smallest]) < 0
      ) {
        smallest = left;
      }

      if (
        right < length &&
        this.compare(this.heap[right], this.heap[smallest]) < 0
      ) {
        smallest = right;
      }

      if (smallest === index) break;

      [this.heap[index], this.heap[smallest]] = [
        this.heap[smallest],
        this.heap[index],
      ];

      index = smallest;
    }
  }
}

// Approach 2: K-Way Merge + Min Heap
// Time Complexity: O(N log k)
// Auxiliary Space: O(k) excluding output

function employeeFreeTime(schedule) {
  const minHeap = new MinHeap(
    (a, b) => getStart(a.interval) - getStart(b.interval),
  );

  // Insert the first interval of every non-empty employee schedule.
  for (let employee = 0; employee < schedule.length; employee++) {
    if (schedule[employee].length > 0) {
      minHeap.push({
        interval: schedule[employee][0],
        employee,
        index: 0,
      });
    }
  }

  if (minHeap.size === 0) {
    return [];
  }

  let previousEnd = -Infinity;
  const freeTime = [];

  while (minHeap.size > 0) {
    const current = minHeap.pop();
    const start = getStart(current.interval);
    const end = getEnd(current.interval);

    if (start > previousEnd) {
      if (previousEnd !== -Infinity) {
        freeTime.push([previousEnd, start]);
      }
    }

    previousEnd = Math.max(previousEnd, end);

    // Insert the next interval from the same employee.
    const nextIndex = current.index + 1;
    const employeeSchedule = schedule[current.employee];

    if (nextIndex < employeeSchedule.length) {
      minHeap.push({
        interval: employeeSchedule[nextIndex],
        employee: current.employee,
        index: nextIndex,
      });
    }
  }

  return freeTime;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: [
      [
        [1, 3],
        [6, 7],
      ],
      [[2, 4]],
      [
        [2, 5],
        [9, 12],
      ],
    ],
    expected: [
      [5, 6],
      [7, 9],
    ],
  },
  {
    name: "Example 2",
    input: [
      [
        [1, 2],
        [5, 6],
      ],
      [[1, 3]],
      [[4, 10]],
    ],
    expected: [[3, 4]],
  },
  {
    name: "No free time",
    input: [[[1, 5]], [[2, 6]]],
    expected: [],
  },
  {
    name: "One employee with gaps",
    input: [
      [
        [1, 2],
        [4, 5],
        [8, 10],
      ],
    ],
    expected: [
      [2, 4],
      [5, 8],
    ],
  },
  {
    name: "All employees have the same interval",
    input: [[[1, 5]], [[1, 5]], [[1, 5]]],
    expected: [],
  },
  {
    name: "Touching intervals",
    input: [[[1, 3]], [[3, 5]]],
    expected: [],
  },
  {
    name: "Empty employee schedules",
    input: [
      [],
      [
        [2, 4],
        [7, 9],
      ],
      [],
    ],
    expected: [[4, 7]],
  },
  {
    name: "Single employee",
    input: [[[1, 3]]],
    expected: [],
  },
  {
    name: "Nested intervals",
    input: [
      [[1, 10]],
      [
        [2, 3],
        [4, 5],
      ],
      [[6, 8]],
    ],
    expected: [],
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function normalizeIntervals(intervals) {
  return intervals
    .map(([start, end]) => [start, end])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}

function runTests() {
  const results = testCases.map(({ name, input, expected }) => {
    const bruteResult = employeeFreeTimeBrute(input);
    const optimizedResult = employeeFreeTime(input);

    const brutePassed =
      JSON.stringify(normalizeIntervals(bruteResult)) ===
      JSON.stringify(normalizeIntervals(expected));

    const optimizedPassed =
      JSON.stringify(normalizeIntervals(optimizedResult)) ===
      JSON.stringify(normalizeIntervals(expected));

    return {
      Test: name,
      Expected: JSON.stringify(expected),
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
