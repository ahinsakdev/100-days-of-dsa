/*
 * Day 20 - Problem 2
 * Linked List Cycle
 * LeetCode 141
 *
 * Approach 1: Brute Force - Visited Set
 * Time: O(n)
 * Space: O(n)
 *
 * Approach 2: Optimized - Floyd's Cycle Detection
 * Time: O(n)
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
// Helper Function
// Create linked list with optional cycle
// --------------------------------------------------

function createLinkedList(values, pos = -1) {
  if (values.length === 0) {
    return null;
  }

  const nodes = values.map((value) => new ListNode(value));

  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  // Connect last node to cycle position
  if (pos !== -1) {
    nodes[nodes.length - 1].next = nodes[pos];
  }

  return nodes[0];
}

// --------------------------------------------------
// Approach 1: Brute Force
// --------------------------------------------------

function hasCycleBrute(head) {
  const visited = new Set();

  let current = head;

  while (current !== null) {
    if (visited.has(current)) {
      return true;
    }

    visited.add(current);
    current = current.next;
  }

  return false;
}

// --------------------------------------------------
// Approach 2: Optimized
// --------------------------------------------------

function hasCycleOptimized(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;

    if (slow === fast) {
      return true;
    }
  }

  return false;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    input: { values: [3, 2, 0, -4], pos: 1 },
    expected: true,
  },
  {
    input: { values: [1, 2], pos: 0 },
    expected: true,
  },
  {
    input: { values: [1], pos: -1 },
    expected: false,
  },
  {
    input: { values: [], pos: -1 },
    expected: false,
  },
  {
    input: { values: [1, 2, 3, 4, 5], pos: -1 },
    expected: false,
  },
  {
    input: { values: [1, 2, 3, 4, 5], pos: 2 },
    expected: true,
  },
  {
    input: { values: [1, 1, 1], pos: -1 },
    expected: false,
  },
  {
    input: { values: [1, 2, 3, 4], pos: 3 },
    expected: true,
  },
  {
    input: { values: [10, 20, 30, 40], pos: 0 },
    expected: true,
  },
  {
    input: { values: [5, 10, 15, 20], pos: -1 },
    expected: false,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = [];

  for (let i = 0; i < testCases.length; i++) {
    const { input, expected } = testCases[i];

    const bruteResult = hasCycleBrute(
      createLinkedList(input.values, input.pos),
    );

    const optimizedResult = hasCycleOptimized(
      createLinkedList(input.values, input.pos),
    );

    const brutePassed = bruteResult === expected;
    const optimizedPassed = optimizedResult === expected;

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
