/*
 * Day 22 - Palindrome Linked List
 * LeetCode 234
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

// ==========================================
// Approach 1: Brute Force
// Convert Linked List to Array
//
// Time: O(n)
// Space: O(n)
// ==========================================

function isPalindromeBrute(head) {
  const values = [];

  let current = head;

  // Store all values
  while (current !== null) {
    values.push(current.val);
    current = current.next;
  }

  // Compare from both ends
  let left = 0;
  let right = values.length - 1;

  while (left < right) {
    if (values[left] !== values[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

// ==========================================
// Approach 2: Optimized
// Slow/Fast Pointers + Reverse Second Half
//
// Time: O(n)
// Space: O(1)
// ==========================================

// Reverse a linked list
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

function isPalindromeOptimized(head) {
  if (head === null || head.next === null) {
    return true;
  }

  // Step 1: Find the middle
  let slow = head;
  let fast = head;

  while (fast.next !== null && fast.next.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Step 2: Reverse the second half
  const secondHalf = reverseList(slow.next);

  // Step 3: Compare both halves
  let first = head;
  let second = secondHalf;

  let isPalindrome = true;

  while (second !== null) {
    if (first.val !== second.val) {
      isPalindrome = false;
      break;
    }

    first = first.next;
    second = second.next;
  }

  // Step 4: Restore the original list
  slow.next = reverseList(secondHalf);

  return isPalindrome;
}

// ==========================================
// Test Cases
// ==========================================

const testCases = [
  {
    input: [1, 2, 2, 1],
    expected: true,
  },
  {
    input: [1, 2, 3, 2, 1],
    expected: true,
  },
  {
    input: [1, 2],
    expected: false,
  },
  {
    input: [1],
    expected: true,
  },
  {
    input: [],
    expected: true,
  },
  {
    input: [1, 2, 3, 4, 5],
    expected: false,
  },
  {
    input: [1, 2, 3, 3, 2, 1],
    expected: true,
  },
  {
    input: [1, 2, 3, 4, 2, 1],
    expected: false,
  },
  {
    input: [0, 0, 0, 0],
    expected: true,
  },
  {
    input: [-1, 2, -1],
    expected: true,
  },
];

// ==========================================
// Test Runner
// ==========================================

function runTests() {
  const results = [];

  let brutePassed = 0;
  let optimizedPassed = 0;

  for (let i = 0; i < testCases.length; i++) {
    const { input, expected } = testCases[i];

    const bruteResult = isPalindromeBrute(arrayToList(input));

    const optimizedResult = isPalindromeOptimized(arrayToList(input));

    const bruteStatus = bruteResult === expected ? "PASS" : "FAIL";

    const optimizedStatus = optimizedResult === expected ? "PASS" : "FAIL";

    if (bruteStatus === "PASS") brutePassed++;
    if (optimizedStatus === "PASS") optimizedPassed++;

    results.push({
      Test: i + 1,
      Input: JSON.stringify(input),
      Expected: expected,
      Brute: bruteStatus,
      Optimized: optimizedStatus,
    });
  }

  console.table(results);

  console.log("-----------------------------------");
  console.log(`Brute Force: ${brutePassed}/${testCases.length} passed`);
  console.log(`Optimized: ${optimizedPassed}/${testCases.length} passed`);
  console.log(
    `Total: ${brutePassed + optimizedPassed}/${testCases.length * 2} checks passed`,
  );
  console.log("-----------------------------------");
}

runTests();
