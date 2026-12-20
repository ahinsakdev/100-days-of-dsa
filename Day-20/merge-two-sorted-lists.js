/*
 * Day 20 - Problem 1
 * Merge Two Sorted Lists
 * LeetCode 21
 *
 * Approach 1: Brute Force - Array + Sorting
 * Time: O((n + m) log(n + m))
 * Space: O(n + m)
 *
 * Approach 2: Optimized - Two Pointers + Dummy Node
 * Time: O(n + m)
 * Auxiliary Space: O(1)
 */

// --------------------------------------------------
// Linked List Node
// --------------------------------------------------

class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

// --------------------------------------------------
// Helper Functions
// --------------------------------------------------

function createLinkedList(values) {
  const dummy = new ListNode(-1);
  let current = dummy;

  for (const value of values) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}

function linkedListToArray(head) {
  const result = [];

  while (head !== null) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

// --------------------------------------------------
// Approach 1: Brute Force
// --------------------------------------------------

function mergeTwoListsBrute(list1, list2) {
  const values = [];

  while (list1 !== null) {
    values.push(list1.val);
    list1 = list1.next;
  }

  while (list2 !== null) {
    values.push(list2.val);
    list2 = list2.next;
  }

  values.sort((a, b) => a - b);

  const dummy = new ListNode(-1);
  let current = dummy;

  for (const value of values) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}

// --------------------------------------------------
// Approach 2: Optimized
// --------------------------------------------------

function mergeTwoListsOptimized(list1, list2) {
  const dummy = new ListNode(-1);
  let current = dummy;

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }

    current = current.next;
  }

  current.next = list1 !== null ? list1 : list2;

  return dummy.next;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    input: [
      [1, 2, 4],
      [1, 3, 4],
    ],
    expected: [1, 1, 2, 3, 4, 4],
  },
  {
    input: [[], []],
    expected: [],
  },
  {
    input: [[], [0]],
    expected: [0],
  },
  {
    input: [[1, 2, 3], []],
    expected: [1, 2, 3],
  },
  {
    input: [[], [1, 2, 3]],
    expected: [1, 2, 3],
  },
  {
    input: [
      [1, 3, 5],
      [2, 4, 6],
    ],
    expected: [1, 2, 3, 4, 5, 6],
  },
  {
    input: [
      [1, 1, 1],
      [1, 1],
    ],
    expected: [1, 1, 1, 1, 1],
  },
  {
    input: [
      [-5, -3, 0],
      [-4, -2, 1],
    ],
    expected: [-5, -4, -3, -2, 0, 1],
  },
  {
    input: [[2], [1]],
    expected: [1, 2],
  },
  {
    input: [
      [1, 4, 7],
      [2, 3, 8, 9],
    ],
    expected: [1, 2, 3, 4, 7, 8, 9],
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = [];

  for (let i = 0; i < testCases.length; i++) {
    const { input, expected } = testCases[i];

    const bruteResult = linkedListToArray(
      mergeTwoListsBrute(
        createLinkedList(input[0]),
        createLinkedList(input[1]),
      ),
    );

    const optimizedResult = linkedListToArray(
      mergeTwoListsOptimized(
        createLinkedList(input[0]),
        createLinkedList(input[1]),
      ),
    );

    const brutePassed =
      JSON.stringify(bruteResult) === JSON.stringify(expected);

    const optimizedPassed =
      JSON.stringify(optimizedResult) === JSON.stringify(expected);

    results.push({
      Test: i + 1,
      Brute: brutePassed ? "PASS" : "FAIL",
      Optimized: optimizedPassed ? "PASS" : "FAIL",
    });
  }

  console.table(results);

  const total = results.length * 2;
  const passed = results.reduce(
    (sum, result) =>
      sum +
      (result.Brute === "PASS" ? 1 : 0) +
      (result.Optimized === "PASS" ? 1 : 0),
    0,
  );

  console.log(`Total: ${total}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${total - passed}`);
}

runTests();
