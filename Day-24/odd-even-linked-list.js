/*
 * Day 24 - Problem 1: Odd Even Linked List
 * LeetCode 328
 *
 * Approach 1: Brute Force (Separate Arrays)
 * Time: O(n)
 * Auxiliary Space: O(n)
 *
 * Approach 2: Optimized (Pointer Manipulation)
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

function oddEvenListBrute(head) {
  if (!head) return null;

  const odd = [];
  const even = [];

  let current = head;
  let index = 1;

  while (current) {
    if (index % 2 === 1) {
      odd.push(current.val);
    } else {
      even.push(current.val);
    }

    current = current.next;
    index++;
  }

  const values = [...odd, ...even];

  current = head;

  for (const value of values) {
    current.val = value;
    current = current.next;
  }

  return head;
}

// ==========================================
// APPROACH 2: OPTIMIZED
// THREE POINTERS
// ==========================================

function oddEvenListOptimized(head) {
  if (!head || !head.next) return head;

  let odd = head;
  let even = head.next;
  const evenHead = even;

  while (even && even.next) {
    odd.next = even.next;
    odd = odd.next;

    even.next = odd.next;
    even = even.next;
  }

  odd.next = evenHead;

  return head;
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
  { input: [1, 2, 3, 4, 5], expected: [1, 3, 5, 2, 4] },
  { input: [2, 1, 3, 5, 6, 4, 7], expected: [2, 3, 6, 7, 1, 5, 4] },
  { input: [], expected: [] },
  { input: [1], expected: [1] },
  { input: [1, 2], expected: [1, 2] },
  { input: [1, 2, 3], expected: [1, 3, 2] },
  { input: [1, 2, 3, 4], expected: [1, 3, 2, 4] },
  { input: [10, 20, 30, 40, 50, 60], expected: [10, 30, 50, 20, 40, 60] },
  { input: [-1, -2, -3, -4, -5], expected: [-1, -3, -5, -2, -4] },
  { input: [0, 0, 0, 0, 0], expected: [0, 0, 0, 0, 0] },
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

    const bruteResult = linkedListToArray(oddEvenListBrute(bruteHead));

    const optimizedResult = linkedListToArray(
      oddEvenListOptimized(optimizedHead),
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
