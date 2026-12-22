/*
 * Day 21 - Reverse Linked List
 * LeetCode 206
 */

// ==========================================
// ListNode
// ==========================================

class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

// ==========================================
// Helper Functions
// ==========================================

function arrayToList(arr) {
  const dummy = new ListNode();
  let current = dummy;

  for (const value of arr) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}

function listToArray(head) {
  const result = [];

  while (head !== null) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

// ==========================================
// Approach 1: Brute Force
// Time: O(n)
// Space: O(n)
// ==========================================

function reverseListBrute(head) {
  const values = [];

  let current = head;

  while (current !== null) {
    values.push(current.val);
    current = current.next;
  }

  const dummy = new ListNode();
  current = dummy;

  for (let i = values.length - 1; i >= 0; i--) {
    current.next = new ListNode(values[i]);
    current = current.next;
  }

  return dummy.next;
}

// ==========================================
// Approach 2: Optimized - Iterative
// Time: O(n)
// Space: O(1)
// ==========================================

function reverseList(head) {
  let prev = null;
  let current = head;

  while (current !== null) {
    const next = current.next;

    current.next = prev;

    prev = current;
    current = next;
  }

  return prev;
}

// ==========================================
// Test Cases
// ==========================================

const testCases = [
  { input: [1, 2, 3, 4, 5], expected: [5, 4, 3, 2, 1] },
  { input: [1, 2], expected: [2, 1] },
  { input: [], expected: [] },
  { input: [1], expected: [1] },
  { input: [1, 2, 3], expected: [3, 2, 1] },
  { input: [10, 20, 30, 40], expected: [40, 30, 20, 10] },
  { input: [7, 8, 9, 10, 11, 12], expected: [12, 11, 10, 9, 8, 7] },
  { input: [-1, -2, -3], expected: [-3, -2, -1] },
  { input: [0, 0, 1], expected: [1, 0, 0] },
  { input: [100], expected: [100] },
];

// ==========================================
// Test Runner
// ==========================================

function runTests() {
  const results = [];

  for (let i = 0; i < testCases.length; i++) {
    const { input, expected } = testCases[i];

    const bruteResult = listToArray(reverseListBrute(arrayToList(input)));

    const optimizedResult = listToArray(reverseList(arrayToList(input)));

    const brutePassed =
      JSON.stringify(bruteResult) === JSON.stringify(expected);

    const optimizedPassed =
      JSON.stringify(optimizedResult) === JSON.stringify(expected);

    results.push({
      Test: i + 1,
      Input: JSON.stringify(input),
      Expected: JSON.stringify(expected),
      Brute: brutePassed ? "PASS" : "FAIL",
      Optimized: optimizedPassed ? "PASS" : "FAIL",
    });
  }

  console.table(results);

  const passed = results.filter(
    (test) => test.Brute === "PASS" && test.Optimized === "PASS",
  ).length;

  console.log(`Total: ${results.length * 2}`);
  console.log(`Passed: ${passed * 2}`);
  console.log(`Failed: ${(results.length - passed) * 2}`);
}

runTests();
