/*
 * Day 24 - Problem 2: Add Two Numbers
 * LeetCode 2
 *
 * Approach 1: Brute Force (BigInt Conversion)
 * Time: O(n + m)
 * Auxiliary Space: O(n + m)
 *
 * Approach 2: Optimized (Digit Addition + Carry)
 * Time: O(max(n, m))
 * Auxiliary Space: O(max(n, m)) output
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

function addTwoNumbersBrute(l1, l2) {
  function toBigInt(head) {
    let multiplier = 1n;
    let number = 0n;

    while (head) {
      number += BigInt(head.val) * multiplier;
      multiplier *= 10n;
      head = head.next;
    }

    return number;
  }

  let sum = toBigInt(l1) + toBigInt(l2);

  const dummy = new ListNode();
  let current = dummy;

  if (sum === 0n) {
    return new ListNode(0);
  }

  while (sum > 0n) {
    const digit = Number(sum % 10n);

    current.next = new ListNode(digit);
    current = current.next;

    sum /= 10n;
  }

  return dummy.next;
}

// ==========================================
// APPROACH 2: OPTIMIZED
// DIGIT ADDITION + CARRY
// ==========================================

function addTwoNumbersOptimized(l1, l2) {
  const dummy = new ListNode();
  let current = dummy;

  let carry = 0;

  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;

    carry = Math.floor(sum / 10);

    const digit = sum % 10;

    current.next = new ListNode(digit);
    current = current.next;

    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }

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
  { l1: [2, 4, 3], l2: [5, 6, 4], expected: [7, 0, 8] },
  { l1: [0], l2: [0], expected: [0] },
  { l1: [9], l2: [1], expected: [0, 1] },
  { l1: [9, 9, 9], l2: [1], expected: [0, 0, 0, 1] },
  { l1: [1], l2: [9, 9], expected: [0, 0, 1] },
  { l1: [5], l2: [5], expected: [0, 1] },
  { l1: [1, 8], l2: [0], expected: [1, 8] },
  { l1: [9, 9, 9, 9], l2: [9, 9, 9, 9], expected: [8, 9, 9, 9, 1] },
  { l1: [2, 4, 9], l2: [5, 6, 4, 9], expected: [7, 0, 4, 0, 1] },
  { l1: [0], l2: [1, 2, 3], expected: [1, 2, 3] },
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
      addTwoNumbersBrute(createLinkedList(test.l1), createLinkedList(test.l2)),
    );

    const optimizedResult = linkedListToArray(
      addTwoNumbersOptimized(
        createLinkedList(test.l1),
        createLinkedList(test.l2),
      ),
    );

    const brutePass =
      JSON.stringify(bruteResult) === JSON.stringify(test.expected);

    const optimizedPass =
      JSON.stringify(optimizedResult) === JSON.stringify(test.expected);

    if (brutePass) brutePassed++;
    if (optimizedPass) optimizedPassed++;

    results.push({
      Test: index + 1,
      L1: JSON.stringify(test.l1),
      L2: JSON.stringify(test.l2),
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
