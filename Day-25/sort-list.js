/*
 * Day 25 - Problem 1: Sort List
 * LeetCode 148
 *
 * Approach 1: Brute Force (Array + Sorting)
 * Time: O(n log n)
 * Auxiliary Space: O(n)
 *
 * Approach 2: Optimized (Merge Sort)
 * Time: O(n log n)
 * Auxiliary Space: O(log n) recursion stack
 */

// ==========================================
// LINKED LIST NODE
// ==========================================

class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

// ==========================================
// APPROACH 1: BRUTE FORCE
// ARRAY + BUILT-IN SORT
// ==========================================

function sortListBrute(head) {
  const nodes = [];

  while (head) {
    nodes.push(head);
    head = head.next;
  }

  nodes.sort((a, b) => a.val - b.val);

  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  if (nodes.length === 0) return null;

  nodes[nodes.length - 1].next = null;

  return nodes[0];
}

// ==========================================
// APPROACH 2: OPTIMIZED
// MERGE SORT
// ==========================================

function sortListOptimized(head) {
  if (!head || !head.next) return head;

  // Find the middle using slow and fast pointers.
  let slow = head;
  let fast = head;
  let previous = null;

  while (fast && fast.next) {
    previous = slow;
    slow = slow.next;
    fast = fast.next.next;
  }

  // Split the linked list into two halves.
  previous.next = null;

  // Recursively sort both halves.
  const left = sortListOptimized(head);
  const right = sortListOptimized(slow);

  // Merge the sorted halves.
  return merge(left, right);
}

function merge(left, right) {
  const dummy = new ListNode();
  let current = dummy;

  while (left && right) {
    if (left.val <= right.val) {
      current.next = left;
      left = left.next;
    } else {
      current.next = right;
      right = right.next;
    }

    current = current.next;
  }

  current.next = left || right;

  return dummy.next;
}

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function createLinkedList(values) {
  const dummy = new ListNode();
  let current = dummy;

  for (const value of values) {
    current.next = new ListNode(value);
    current = current.next;
  }

  return dummy.next;
}

function linkedListToArray(head) {
  const result = [];

  while (head) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

// ==========================================
// TEST CASES
// ==========================================

const testCases = [
  { input: [4, 2, 1, 3], expected: [1, 2, 3, 4] },
  { input: [-1, 5, 3, 4, 0], expected: [-1, 0, 3, 4, 5] },
  { input: [], expected: [] },
  { input: [1], expected: [1] },
  { input: [2, 1], expected: [1, 2] },
  { input: [5, 4, 3, 2, 1], expected: [1, 2, 3, 4, 5] },
  { input: [1, 2, 3, 4, 5], expected: [1, 2, 3, 4, 5] },
  { input: [3, 3, 1, 2, 2], expected: [1, 2, 2, 3, 3] },
  { input: [0, -1, 0, -2, 2], expected: [-2, -1, 0, 0, 2] },
  { input: [10, 30, 20, 40, 5, 15], expected: [5, 10, 15, 20, 30, 40] },
];

// ==========================================
// TEST RUNNER
// ==========================================

function runTests() {
  const results = [];
  let brutePassed = 0;
  let optimizedPassed = 0;

  for (const [index, test] of testCases.entries()) {
    const bruteResult = linkedListToArray(
      sortListBrute(createLinkedList(test.input)),
    );

    const optimizedResult = linkedListToArray(
      sortListOptimized(createLinkedList(test.input)),
    );

    const brutePass =
      JSON.stringify(bruteResult) === JSON.stringify(test.expected);

    const optimizedPass =
      JSON.stringify(optimizedResult) === JSON.stringify(test.expected);

    if (brutePass) brutePassed++;
    if (optimizedPass) optimizedPassed++;

    results.push({
      Test: index + 1,
      Input: JSON.stringify(test.input),
      Expected: JSON.stringify(test.expected),
      Brute: brutePass ? "PASS" : "FAIL",
      Optimized: optimizedPass ? "PASS" : "FAIL",
    });
  }

  console.table(results);

  console.log("-----------------------------------");
  console.log(`Brute Force: ${brutePassed}/${testCases.length}`);
  console.log(`Optimized: ${optimizedPassed}/${testCases.length}`);
  console.log(
    `Total: ${brutePassed + optimizedPassed}/${testCases.length * 2} checks passed`,
  );
  console.log("-----------------------------------");
}

runTests();
