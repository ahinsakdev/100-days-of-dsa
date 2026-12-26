# Day 25 — 100 Days of DSA

**Date:** December 26, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on linked-list sorting and pointer manipulation. Both problems helped strengthen understanding of linked-list traversal, reversing, splitting, and merging nodes without relying on extra data structures in the optimized solutions.

## 📌 Problems Solved

| # | Problem | LeetCode | Difficulty | Topics |
|---|---|---|---|---|
| 1 | Sort List | 148 | Medium | Linked List, Merge Sort, Divide and Conquer |
| 2 | Reorder List | 143 | Medium | Linked List, Two Pointers, Reversal |

---

## 1. Sort List

**Problem:** Sort a linked list in ascending order and return its head.

### Approaches

**Approach 1: Brute Force — Array Sorting**

- Traverse the linked list and store node references in an array.
- Sort the array based on node values.
- Relink the original nodes in sorted order.

**Complexity:**
- Time: O(n log n)
- Auxiliary Space: O(n)

**Approach 2: Optimized — Merge Sort**

- Find the middle of the linked list using slow and fast pointers.
- Split the list into two halves.
- Recursively sort both halves.
- Merge the sorted halves using a dummy node.

**Complexity:**
- Time: O(n log n)
- Auxiliary Space: O(log n) for the recursion stack.

### Key Concepts Learned

- Merge Sort on linked lists
- Divide and Conquer
- Slow and Fast Pointers
- Splitting a linked list
- Merging two sorted linked lists

**Key takeaway:** Merge Sort is particularly suitable for linked lists because we can split and merge nodes through pointer manipulation without requiring random access.

---

## 2. Reorder List

**Problem:** Reorder a linked list in the following pattern:

`L0 → L1 → ... → Ln-1 → Ln`

Becomes:

`L0 → Ln → L1 → Ln-1 → L2 → ...`

### Approaches

**Approach 1: Brute Force — Array of Nodes**

- Store all linked-list nodes in an array.
- Use two pointers, one from the beginning and one from the end.
- Relink nodes alternately from both sides.

**Complexity:**
- Time: O(n)
- Auxiliary Space: O(n)

**Approach 2: Optimized — In-Place Reordering**

Three main steps:

1. Find the middle of the linked list using slow and fast pointers.
2. Reverse the second half of the linked list.
3. Merge both halves alternately.

**Complexity:**
- Time: O(n)
- Auxiliary Space: O(1)

### Key Concepts Learned

- Slow and Fast Pointers
- Finding the middle node
- Reversing a linked list
- In-place pointer manipulation
- Alternating node merging

**Key takeaway:** Several linked-list operations can be combined to solve a problem efficiently without using an additional array.

---

## 📊 Complexity Summary

| Problem | Approach | Time | Auxiliary Space |
|---|---|---|---|
| Sort List | Brute Force | O(n log n) | O(n) |
| Sort List | Merge Sort | O(n log n) | O(log n) |
| Reorder List | Brute Force | O(n) | O(n) |
| Reorder List | Optimized | O(n) | O(1) |

## 🧪 Test Results

Both approaches were tested against 10 test cases for each problem.

| Problem | Brute Force | Optimized |
|---|---:|---:|
| Sort List | 10/10 | 10/10 |
| Reorder List | 10/10 | 10/10 |
| **Total** | **20/20** | **20/20** |

**Result: 40/40 checks passed.**

Test coverage included:
- Empty and single-node lists
- Odd and even list lengths
- Duplicate values
- Negative values
- Already sorted and reverse-sorted lists

## 📁 File Structure

```text
Day-25/
├── sort-list.js
└── reorder-list.js
```

## 💡 Daily Learnings

Day 25 strengthened my understanding of linked-list algorithms and pointer manipulation.

The biggest learning was understanding how to solve complex linked-list problems by combining smaller operations:

- Finding the middle
- Splitting the list
- Reversing nodes
- Merging nodes

I also learned why Merge Sort works well with linked lists and how in-place pointer manipulation can reduce auxiliary space.

**Progress:** 25/100 Days Completed  
**Problems Solved:** 50/200

Two problems a day. Consistency over perfection.

#100DaysOfDSA #JavaScript #DSA #LeetCode #LinkedList #ProblemSolving