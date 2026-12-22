# Day 21 — Linked List Problems

**Date:** December 21, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

## Overview

Day 21 focused on strengthening linked list fundamentals through pointer manipulation and the slow and fast pointer technique.

Solved two problems using brute-force and optimized approaches, with both implementations tested against 10 test cases per problem.

## Problems Solved

### 1. Reverse Linked List

**LeetCode:** [206. Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/)

**Problem:** Given the head of a singly linked list, reverse the list and return its new head.

#### Approach 1: Brute Force — Array-Based Reversal

- Traverse the linked list and store node values in an array.
- Iterate through the array in reverse order.
- Create a new linked list using the reversed values.

**Complexity Analysis:**

| Complexity | Value |
|---|---|
| Time | O(n) |
| Auxiliary Space | O(n) |

#### Approach 2: Optimized — Iterative Pointer Reversal

Reverse the linked list by changing the direction of each node's `next` pointer.

Three pointers are used:

- `prev`: Stores the previous node.
- `current`: Points to the current node.
- `next`: Temporarily stores the next node.

**Steps:**

1. Save the next node before changing the current pointer.
2. Point the current node towards the previous node.
3. Move `prev` to the current node.
4. Move `current` to the saved next node.
5. Continue until the current node becomes `null`.

Return `prev` as the new head.

**Complexity Analysis:**

| Complexity | Value |
|---|---|
| Time | O(n) |
| Auxiliary Space | O(1) |

---

### 2. Middle of the Linked List

**LeetCode:** [876. Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/)

**Problem:** Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second middle node.

#### Approach 1: Brute Force — Count and Traverse

- Traverse the linked list and count the total number of nodes.
- Calculate the middle index using `Math.floor(length / 2)`.
- Traverse again until reaching the middle node.
- Return the middle node.

**Complexity Analysis:**

| Complexity | Value |
|---|---|
| Time | O(n) |
| Auxiliary Space | O(1) |

#### Approach 2: Optimized — Slow and Fast Pointers

Use two pointers moving at different speeds:

- `slow` moves one node at a time.
- `fast` moves two nodes at a time.

When `fast` reaches the end of the linked list, `slow` points to the middle node.

For an even-length linked list, this naturally returns the second middle node.

**Complexity Analysis:**

| Complexity | Value |
|---|---|
| Time | O(n) |
| Auxiliary Space | O(1) |

---

## Key Concepts Practiced

- Singly Linked Lists
- Node creation and traversal
- Pointer manipulation
- Reversing linked list connections
- Dummy node technique in helper functions
- Slow and Fast Pointer technique
- In-place algorithm optimization
- Time and auxiliary space complexity

## Key Learnings

1. A linked list can be reversed without creating additional nodes by carefully changing its pointers.
2. Saving `current.next` before modifying a pointer prevents losing access to the remaining list.
3. The slow and fast pointer technique helps find the middle node in a single traversal.
4. Using `Math.floor(length / 2)` ensures the second middle node is selected for even-length lists.
5. Optimized pointer-based solutions can achieve O(1) auxiliary space.

## Complexity Summary

| Problem | Approach | Time | Auxiliary Space |
|---|---|---|---|
| Reverse Linked List | Brute Force | O(n) | O(n) |
| Reverse Linked List | Optimized | O(n) | O(1) |
| Middle of Linked List | Brute Force | O(n) | O(1) |
| Middle of Linked List | Optimized | O(n) | O(1) |

## Test Results

Both approaches were tested against 10 test cases for each problem.

| Problem | Brute | Optimized | Total Checks |
|---|---:|---:|---:|
| Reverse Linked List | 10/10 | 10/10 | 20/20 |
| Middle of Linked List | 10/10 | 10/10 | 20/20 |
| **Total** | **20/20** | **20/20** | **40/40** |

**Overall Result: 40/40 checks passed.**

- Total failed checks: 0
- Both brute-force and optimized implementations passed all tests.

## Folder Structure

```text
Day-21/
├── README.md
├── reverse-linked-list.js
└── middle-of-linked-list.js
```

## Daily Reflection

Day 21 strengthened my understanding of linked lists and pointer manipulation.

The most important takeaway was learning how to reverse node connections in place and how two pointers moving at different speeds can solve linked list problems efficiently.

Continuing to focus on understanding the logic, comparing approaches, and writing test cases before moving forward.

**Progress: 21/100 Days Completed — 42/200 Problems Solved.**

---

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving #LinkedList