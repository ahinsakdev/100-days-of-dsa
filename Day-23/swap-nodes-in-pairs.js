/*
 * Day-23: Swap Nodes in Pairs
 * LeetCode 24
 *
 * Approach 1: Brute Force — Array of Nodes
 * Time: O(n)
 * Auxiliary Space: O(n)
 *
 * Approach 2: Optimized — Pointer Manipulation
 * Time: O(n)
 * Auxiliary Space: O(1)
 */

// ----------------------------------------
// Linked List Helpers
// ----------------------------------------

class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}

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

// ----------------------------------------
// Approach 1: Brute Force
// ----------------------------------------

function swapPairsBrute(head) {
  const nodes = [];

  let current = head;

  while (current) {
    nodes.push(current);
    current = current.next;
  }

  // Swap adjacent node references.
  for (let i = 0; i + 1 < nodes.length; i += 2) {
    [nodes[i], nodes[i + 1]] = [nodes[i + 1], nodes[i]];
  }

  // Reconnect the nodes.
  for (let i = 0; i < nodes.length - 1; i++) {
    nodes[i].next = nodes[i + 1];
  }

  if (nodes.length > 0) {
    nodes[nodes.length - 1].next = null;
  }

  return nodes[0] || null;
}

// ----------------------------------------
// Approach 2: Optimized
// ----------------------------------------

function swapPairsOptimized(head) {
  const dummy = new ListNode(0, head);

  let previous = dummy;

  while (previous.next && previous.next.next) {
    const first = previous.next;
    const second = first.next;

    // Swap the two nodes.
    first.next = second.next;
    second.next = first;
    previous.next = second;

    // Move to the next pair.
    previous = first;
  }

  return dummy.next;
}

// ----------------------------------------
// Test Cases
// ----------------------------------------

const testCases = [
  {
    input: [],
    expected: [],
  },
  {
    input: [1],
    expected: [1],
  },
  {
    input: [1, 2],
    expected: [2, 1],
  },
  {
    input: [1, 2, 3],
    expected: [2, 1, 3],
  },
  {
    input: [1, 2, 3, 4],
    expected: [2, 1, 4, 3],
  },
  {
    input: [1, 2, 3, 4, 5],
    expected: [2, 1, 4, 3, 5],
  },
  {
    input: [7, 7],
    expected: [7, 7],
  },
  {
    input: [-1, -2, -3, -4],
    expected: [-2, -1, -4, -3],
  },
  {
    input: [10, 20, 30, 40, 50, 60],
    expected: [20, 10, 40, 30, 60, 50],
  },
  {
    input: [1, 2, 3, 4, 5, 6, 7],
    expected: [2, 1, 4, 3, 6, 5, 7],
  },
];

// ----------------------------------------
// Test Runner
// ----------------------------------------

function runTests() {
  const results = [];

  let brutePassed = 0;
  let optimizedPassed = 0;

  for (const [index, test] of testCases.entries()) {
    const bruteResult = linkedListToArray(
      swapPairsBrute(createLinkedList(test.input)),
    );

    const optimizedResult = linkedListToArray(
      swapPairsOptimized(createLinkedList(test.input)),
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

  console.log(`Brute Force: ${brutePassed}/${testCases.length}`);
  console.log(`Optimized: ${optimizedPassed}/${testCases.length}`);

  console.log(
    `Total: ${brutePassed + optimizedPassed}/${
      testCases.length * 2
    } test checks passed`,
  );
}

runTests();
