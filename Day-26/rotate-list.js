/**
 * Day 26 - Problem 1: Rotate List
 * LeetCode 61 - Medium
 *
 * Brute Force:
 * Time: O(n)
 * Auxiliary Space: O(n)
 *
 * Optimized:
 * Time: O(n)
 * Auxiliary Space: O(1)
 */

// ListNode Definition
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Convert Array to Linked List
function buildList(values) {
  const dummy = new ListNode();
  let current = dummy;

  for (const value of values) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}

// Convert Linked List to Array
function listToArray(head) {
  const result = [];

  while (head) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

// --------------------------------------------------
// Approach 1: Brute Force - Using Array
// --------------------------------------------------

function rotateRightBrute(head, k) {
  if (!head || !head.next || k === 0) {
    return head;
  }

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  const length = nodes.length;
  k %= length;

  if (k === 0) {
    return head;
  }

  const newHeadIndex = length - k;

  nodes[length - 1].next = nodes[0];

  nodes[newHeadIndex - 1].next = null;

  return nodes[newHeadIndex];
}

// --------------------------------------------------
// Approach 2: Optimized - Circular Linked List
// --------------------------------------------------

function rotateRightOptimized(head, k) {
  if (!head || !head.next || k === 0) {
    return head;
  }

  let length = 1;
  let tail = head;

  // Find length and tail
  while (tail.next) {
    tail = tail.next;
    length++;
  }

  k %= length;

  if (k === 0) {
    return head;
  }

  // Create a circular linked list
  tail.next = head;

  // Find the new tail
  let stepsToNewTail = length - k - 1;
  let newTail = head;

  while (stepsToNewTail > 0) {
    newTail = newTail.next;
    stepsToNewTail--;
  }

  // Break the circle
  const newHead = newTail.next;
  newTail.next = null;

  return newHead;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  { input: [1, 2, 3, 4, 5], k: 2, expected: [4, 5, 1, 2, 3] },
  { input: [0, 1, 2], k: 4, expected: [2, 0, 1] },
  { input: [1], k: 10, expected: [1] },
  { input: [], k: 5, expected: [] },
  { input: [1, 2], k: 1, expected: [2, 1] },
  { input: [1, 2, 3], k: 0, expected: [1, 2, 3] },
  { input: [1, 2, 3, 4], k: 4, expected: [1, 2, 3, 4] },
  { input: [1, 2, 3, 4, 5], k: 1, expected: [5, 1, 2, 3, 4] },
  { input: [1, 2, 3, 4, 5], k: 5, expected: [1, 2, 3, 4, 5] },
  { input: [1, 2, 3, 4, 5, 6], k: 8, expected: [5, 6, 1, 2, 3, 4] },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  let brutePassed = 0;
  let optimizedPassed = 0;

  const results = testCases.map((test, index) => {
    const bruteResult = listToArray(
      rotateRightBrute(buildList(test.input), test.k),
    );

    const optimizedResult = listToArray(
      rotateRightOptimized(buildList(test.input), test.k),
    );

    const brutePass =
      JSON.stringify(bruteResult) === JSON.stringify(test.expected);

    const optimizedPass =
      JSON.stringify(optimizedResult) === JSON.stringify(test.expected);

    if (brutePass) brutePassed++;
    if (optimizedPass) optimizedPassed++;

    return {
      Test: index + 1,
      Input: JSON.stringify(test.input),
      K: test.k,
      Expected: JSON.stringify(test.expected),
      Brute: brutePass ? "PASS" : "FAIL",
      Optimized: optimizedPass ? "PASS" : "FAIL",
    };
  });

  console.table(results);

  console.log("\nTest Summary:");
  console.log(`Brute Force: ${brutePassed}/${testCases.length}`);
  console.log(`Optimized: ${optimizedPassed}/${testCases.length}`);
  console.log(
    `Total: ${brutePassed + optimizedPassed}/${testCases.length * 2}`,
  );
}

runTests();
