# Day 26 — 100 Days of DSA 🚀

**Date:** December 27, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Another day of strengthening problem-solving skills with JavaScript. Today, I practiced linked list rotation, group-based reversal, and in-place pointer manipulation using brute-force and optimized approaches.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Rotate List](https://leetcode.com/problems/rotate-list/) | Medium | Linked List, Two Pointers |
| 2 | [Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/) | Hard | Linked List, Pointer Manipulation |

---

## 1. Rotate List

**Problem:** Given the head of a linked list, rotate the list to the right by `k` places and return the modified list.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Array + Node References | O(n) | O(n) |
| Optimized | Circular Linked List | O(n) | O(1) auxiliary |

### Key Concepts

- Singly Linked List
- Array of Node References
- Circular Linked List
- Modulo Operation
- Pointer Manipulation
- Finding the New Head and Tail

### Optimal Approach

First, traversed the linked list to find its length and tail node.

Calculated the effective rotation using `k % length` to avoid unnecessary rotations.

Then connected the tail to the original head, forming a circular linked list. Traversed to find the new tail, broke the circular connection, and returned the new head.

**Key takeaway:** Converting a linked list into a circular structure temporarily makes rotation easier and allows the operation to be performed in linear time with constant auxiliary space.

---

## 2. Reverse Nodes in k-Group

**Problem:** Given the head of a linked list, reverse the nodes of the list `k` at a time and return the modified list. Any remaining nodes that do not form a complete group must remain unchanged.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Array + Group Reversal | O(n) | O(n) |
| Optimized | In-place Group Reversal | O(n) | O(1) auxiliary |

### Key Concepts

- Singly Linked List
- Array of Node References
- Dummy Node Technique
- Group-based Reversal
- In-place Pointer Manipulation
- Maintaining Connections Between Groups

### Optimal Approach

Used a dummy node to simplify the connection between reversed groups.

For each group, found the kth node and checked whether a complete group was available. Saved the connection to the next group before reversing the current group's pointers.

After reversing the group, connected it to the previous part of the list and continued with the next group.

If fewer than `k` nodes remained, left them unchanged.

**Key takeaway:** Careful pointer management allows multiple groups of a linked list to be reversed in place without using additional data structures.

---

## Key Learnings

- Understood how to rotate a linked list using a circular linked list.
- Practiced using modulo to handle rotations efficiently.
- Improved understanding of finding new heads and tails.
- Learned how to reverse linked-list nodes in groups of `k`.
- Practiced the dummy node technique for simplifying pointer connections.
- Strengthened in-place linked-list manipulation.
- Compared brute-force and optimized solutions based on time and space complexity.

## Complexity Summary

| Problem | Optimal Time | Auxiliary Space |
|---|---|---|
| Rotate List | O(n) | O(1) |
| Reverse Nodes in k-Group | O(n) | O(1) |

## File Structure

```text
Day-26/
├── README.md
├── rotate-list.js
└── reverse-nodes-in-k-group.js
```

Each JavaScript file includes:
- Brute-force and optimized implementations.
- Time and space complexity.
- 10 test cases covering different scenarios and edge cases.
- Test runner comparing both approaches.

## Test Results

| Problem | Brute | Optimized | Total |
|---|---:|---:|---:|
| Rotate List | 10/10 | 10/10 | 20/20 |
| Reverse Nodes in k-Group | 10/10 | 10/10 | 20/20 |
| **Total** | **20/20** | **20/20** | **40/40** |

**40/40 checks passed. No failures.**

## Daily Reflection

Day 26 strengthened my understanding of linked-list manipulation and pointer management. I learned how circular linked lists simplify rotation and how careful pointer connections make group-based reversal possible without additional memory.

The focus was on understanding how nodes connect, how to preserve links during reversal, and how to solve complex linked-list problems efficiently.

---

**Progress:** 26/100 Days Completed  
**Problems Solved:** 52/200  
**Completion:** 26%

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving