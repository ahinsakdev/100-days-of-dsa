/*
 * Day 23 - Problem 1: Remove Nth Node From End of List
 * LeetCode 19
 *
 * Approach 1: Brute Force (Length Calculation)
 * Time: O(n)
 * Auxiliary Space: O(1)
 *
 * Approach 2: Optimized (Two Pointers + Dummy Node)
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
// ==========================================

function removeNthFromEndBrute(head, n) {
  let length = 0;
  let current = head;

  // Calculate linked list length.
  while (current !== null) {
    length++;
    current = current.next;
  }

  // Find position from the beginning.
  const position = length - n;

  // Removing the head node.
  if (position === 0) {
    return head.next;
  }

  current = head;

  // Reach the node before the target.
  for (let i = 0; i < position - 1; i++) {
    current = current.next;
  }

  // Remove the target node.
  current.next = current.next.next;

  return head;
}

// ==========================================
// APPROACH 2: OPTIMIZED
// TWO POINTERS + DUMMY NODE
// ==========================================

function removeNthFromEndOptimized(head, n) {
  const dummy = new ListNode(0, head);

  let fast = dummy;
  let slow = dummy;

  // Move fast pointer n + 1 steps.
  for (let i = 0; i <= n; i++) {
    fast = fast.next;
  }

  // Move both pointers until fast reaches null.
  while (fast !== null) {
    fast = fast.next;
    slow = slow.next;
  }

  // Remove the target node.
  slow.next = slow.next.next;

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

  while (head !== null) {
    result.push(head.val);
    head = head.next;
  }

  return result;
}

// ==========================================
// TEST CASES
// ==========================================

const testCases = [
  {
    input: [1, 2, 3, 4, 5],
    n: 2,
    expected: [1, 2, 3, 5],
  },
  {
    input: [1],
    n: 1,
    expected: [],
  },
  {
    input: [1, 2],
    n: 1,
    expected: [1],
  },
  {
    input: [1, 2],
    n: 2,
    expected: [2],
  },
  {
    input: [1, 2, 3, 4, 5],
    n: 5,
    expected: [2, 3, 4, 5],
  },
  {
    input: [1, 2, 3, 4, 5],
    n: 1,
    expected: [1, 2, 3, 4],
  },
  {
    input: [10, 20, 30, 40],
    n: 2,
    expected: [10, 20, 40],
  },
  {
    input: [1, 2, 3],
    n: 3,
    expected: [2, 3],
  },
  {
    input: [-1, -2, -3, -4],
    n: 2,
    expected: [-1, -2, -4],
  },
  {
    input: [0, 0, 0, 0],
    n: 3,
    expected: [0, 0, 0],
  },
];

// ==========================================
// TEST RUNNER
// ==========================================

function runTests() {
  const results = [];

  let brutePassed = 0;
  let optimizedPassed = 0;

  for (let i = 0; i < testCases.length; i++) {
    const test = testCases[i];

    const bruteHead = createLinkedList(test.input);
    const optimizedHead = createLinkedList(test.input);

    const bruteResult = linkedListToArray(
      removeNthFromEndBrute(bruteHead, test.n),
    );

    const optimizedResult = linkedListToArray(
      removeNthFromEndOptimized(optimizedHead, test.n),
    );

    const brutePass =
      JSON.stringify(bruteResult) === JSON.stringify(test.expected);

    const optimizedPass =
      JSON.stringify(optimizedResult) === JSON.stringify(test.expected);

    if (brutePass) brutePassed++;
    if (optimizedPass) optimizedPassed++;

    results.push({
      Test: i + 1,
      Input: JSON.stringify(test.input),
      N: test.n,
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
