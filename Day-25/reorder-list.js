/*
 * Day 25 - Problem 2: Reorder List
 * LeetCode 143
 *
 * Approach 1: Brute Force (Array + Two Pointers)
 * Time: O(n)
 * Auxiliary Space: O(n)
 *
 * Approach 2: Optimized
 * Middle + Reverse + Merge
 * Time: O(n)
 * Auxiliary Space: O(1)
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
// ARRAY + TWO POINTERS
// ==========================================

function reorderListBrute(head) {
  if (!head || !head.next) return;

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  let left = 0;
  let right = nodes.length - 1;

  while (left < right) {
    nodes[left].next = nodes[right];
    left++;

    if (left === right) break;

    nodes[right].next = nodes[left];
    right--;
  }

  nodes[left].next = null;
}

// ==========================================
// APPROACH 2: OPTIMIZED
// MIDDLE + REVERSE + MERGE
// ==========================================

function reorderListOptimized(head) {
  if (!head || !head.next) return;

  // STEP 1: Find the middle.
  let slow = head;
  let fast = head;

  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // STEP 2: Split the second half.
  let second = slow.next;
  slow.next = null;

  // STEP 3: Reverse the second half.
  let previous = null;
  let current = second;

  while (current) {
    const nextNode = current.next;

    current.next = previous;
    previous = current;
    current = nextNode;
  }

  second = previous;

  // STEP 4: Merge both halves alternately.
  let first = head;

  while (second) {
    const firstNext = first.next;
    const secondNext = second.next;

    first.next = second;
    second.next = firstNext;

    first = firstNext;
    second = secondNext;
  }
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
  { input: [1, 2, 3, 4], expected: [1, 4, 2, 3] },
  { input: [1, 2, 3, 4, 5], expected: [1, 5, 2, 4, 3] },
  { input: [1], expected: [1] },
  { input: [1, 2], expected: [1, 2] },
  { input: [1, 2, 3], expected: [1, 3, 2] },
  { input: [1, 2, 3, 4, 5, 6], expected: [1, 6, 2, 5, 3, 4] },
  { input: [], expected: [] },
  {
    input: [10, 20, 30, 40, 50, 60, 70],
    expected: [10, 70, 20, 60, 30, 50, 40],
  },
  { input: [-1, -2, -3, -4, -5], expected: [-1, -5, -2, -4, -3] },
  { input: [7, 7, 7, 7], expected: [7, 7, 7, 7] },
];

// ==========================================
// TEST RUNNER
// ==========================================

function runTests() {
  const results = [];
  let brutePassed = 0;
  let optimizedPassed = 0;

  for (const [index, test] of testCases.entries()) {
    const bruteHead = createLinkedList(test.input);
    const optimizedHead = createLinkedList(test.input);

    reorderListBrute(bruteHead);
    reorderListOptimized(optimizedHead);

    const bruteResult = linkedListToArray(bruteHead);
    const optimizedResult = linkedListToArray(optimizedHead);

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
