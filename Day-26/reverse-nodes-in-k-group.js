/**
 * Day 26 - Problem 2: Reverse Nodes in k-Group
 * LeetCode 25 - Hard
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

function reverseKGroupBrute(head, k) {
  if (!head || k <= 1) {
    return head;
  }

  const nodes = [];
  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  for (let i = 0; i + k <= nodes.length; i += k) {
    let left = i;
    let right = i + k - 1;

    while (left < right) {
      [nodes[left], nodes[right]] = [nodes[right], nodes[left]];

      left++;
      right--;
    }
  }

  // Reconnect nodes in their new order
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  nodes[nodes.length - 1].next = null;

  return nodes[0];
}

// --------------------------------------------------
// Approach 2: Optimized - In-place Reversal
// --------------------------------------------------

function reverseKGroupOptimized(head, k) {
  if (!head || k <= 1) {
    return head;
  }

  const dummy = new ListNode(0, head);
  let groupPrev = dummy;

  while (true) {
    // Find the kth node
    let kth = groupPrev;

    for (let i = 0; i < k && kth; i++) {
      kth = kth.next;
    }

    // Fewer than k nodes remain
    if (!kth) {
      break;
    }

    const groupNext = kth.next;

    // Reverse current group
    let prev = groupNext;
    let current = groupPrev.next;

    while (current !== groupNext) {
      const nextNode = current.next;

      current.next = prev;
      prev = current;
      current = nextNode;
    }

    // Connect previous group to reversed group
    const oldGroupHead = groupPrev.next;

    groupPrev.next = kth;

    // Move to the next group
    groupPrev = oldGroupHead;
  }

  return dummy.next;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  { input: [1, 2, 3, 4, 5], k: 2, expected: [2, 1, 4, 3, 5] },
  { input: [1, 2, 3, 4, 5], k: 3, expected: [3, 2, 1, 4, 5] },
  { input: [1, 2, 3, 4, 5], k: 1, expected: [1, 2, 3, 4, 5] },
  { input: [1], k: 1, expected: [1] },
  { input: [], k: 2, expected: [] },
  { input: [1, 2], k: 2, expected: [2, 1] },
  { input: [1, 2, 3, 4], k: 4, expected: [4, 3, 2, 1] },
  { input: [1, 2, 3, 4, 5, 6], k: 2, expected: [2, 1, 4, 3, 6, 5] },
  { input: [1, 2, 3, 4, 5, 6, 7], k: 3, expected: [3, 2, 1, 6, 5, 4, 7] },
  { input: [1, 2, 3, 4, 5], k: 6, expected: [1, 2, 3, 4, 5] },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  let brutePassed = 0;
  let optimizedPassed = 0;

  const results = testCases.map((test, index) => {
    const bruteResult = listToArray(
      reverseKGroupBrute(buildList(test.input), test.k),
    );

    const optimizedResult = listToArray(
      reverseKGroupOptimized(buildList(test.input), test.k),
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
