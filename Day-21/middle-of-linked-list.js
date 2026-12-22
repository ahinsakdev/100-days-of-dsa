/*
 * Day 21 - Middle of the Linked List
 * LeetCode 876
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
// Space: O(1)
// ==========================================

function middleNodeBrute(head) {
  let length = 0;
  let current = head;

  // Step 1: Count nodes
  while (current !== null) {
    length++;
    current = current.next;
  }

  // Step 2: Find middle index
  const middleIndex = Math.floor(length / 2);

  // Step 3: Traverse to middle
  current = head;

  for (let i = 0; i < middleIndex; i++) {
    current = current.next;
  }

  return current;
}

// ==========================================
// Approach 2: Optimized
// Slow and Fast Pointers
// Time: O(n)
// Space: O(1)
// ==========================================

function middleNode(head) {
  let slow = head;
  let fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}

// ==========================================
// Test Cases
// ==========================================

const testCases = [
  { input: [1, 2, 3, 4, 5], expected: [3, 4, 5] },
  { input: [1, 2, 3, 4, 5, 6], expected: [4, 5, 6] },
  { input: [1], expected: [1] },
  { input: [1, 2], expected: [2] },
  { input: [1, 2, 3], expected: [2, 3] },
  { input: [10, 20, 30, 40], expected: [30, 40] },
  { input: [7, 8, 9, 10, 11, 12, 13], expected: [10, 11, 12, 13] },
  { input: [5, 10, 15, 20, 25, 30], expected: [20, 25, 30] },
  { input: [-1, -2, -3, -4, -5], expected: [-3, -4, -5] },
  {
    input: [100, 200, 300, 400, 500, 600, 700, 800],
    expected: [500, 600, 700, 800],
  },
];

// ==========================================
// Test Runner
// ==========================================

function runTests() {
  const results = [];

  for (let i = 0; i < testCases.length; i++) {
    const { input, expected } = testCases[i];

    const bruteResult = listToArray(middleNodeBrute(arrayToList(input)));

    const optimizedResult = listToArray(middleNode(arrayToList(input)));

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
