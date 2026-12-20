# Day 20 — 100 Days of DSA 🚀

**Date:** December 20, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Another day of strengthening problem-solving skills with JavaScript. Today, I practiced linked list manipulation, pointer management, and cycle detection using brute-force and optimized approaches.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | Easy | Linked List, Two Pointers |
| 2 | [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) | Easy | Linked List, Hash Set, Fast & Slow Pointers |

---

## 1. Merge Two Sorted Lists

**Problem:** Merge two sorted linked lists into one sorted linked list and return its head.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Array + Sorting | O((n+m) log(n+m)) | O(n+m) |
| Optimized | Two Pointers + Dummy Node | O(n+m) | O(1) auxiliary |

### Key Concepts

- Singly Linked List
- Dummy Node Technique
- Pointer Manipulation
- Two Pointers
- Reusing Existing Nodes

### Optimal Approach

Used a dummy node to simplify linked-list construction and two pointers to compare the current nodes of both lists.

At each step, attached the smaller node to the merged list and moved its corresponding pointer forward.

When one list became empty, attached the remaining nodes of the other list.

**Key takeaway:** Since both lists are already sorted, merging them directly avoids unnecessary sorting and achieves linear time complexity.

---

## 2. Linked List Cycle

**Problem:** Determine whether a linked list contains a cycle.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Visited Set | O(n) | O(n) |
| Optimized | Floyd's Cycle Detection | O(n) | O(1) |

### Key Concepts

- Linked List Traversal
- Hash Set
- Node References
- Slow and Fast Pointers
- Floyd's Cycle Detection Algorithm

### Optimal Approach

Used Floyd's Cycle Detection Algorithm with two pointers:

- **Slow:** Moves one node at a time.
- **Fast:** Moves two nodes at a time.

If both pointers meet, a cycle exists. If the fast pointer reaches null, no cycle exists.

**Key takeaway:** Two pointers moving at different speeds can detect a linked-list cycle without requiring additional memory.

---

## Key Learnings

- Understood how to merge two sorted linked lists efficiently.
- Practiced the dummy node technique for simplifying linked-list operations.
- Improved understanding of node references and pointer manipulation.
- Learned how a Set can track previously visited nodes.
- Implemented Floyd's Cycle Detection using slow and fast pointers.
- Compared brute-force and optimized solutions based on time and space complexity.

## Complexity Summary

| Problem | Optimal Time | Auxiliary Space |
|---|---|---|
| Merge Two Sorted Lists | O(n+m) | O(1) |
| Linked List Cycle | O(n) | O(1) |

## File Structure

```text
Day-20/
├── README.md
├── merge-two-sorted-lists.js
└── linked-list-cycle.js
```

Each JavaScript file includes:
- Brute-force and optimized implementations.
- Time and space complexity.
- Multiple test cases covering edge cases.
- Test runner comparing both approaches.

## Test Results

| Problem | Brute | Optimized | Total |
|---|---:|---:|---:|
| Merge Two Sorted Lists | 10/10 | 10/10 | 20/20 |
| Linked List Cycle | 10/10 | 10/10 | 20/20 |
| **Total** | **20/20** | **20/20** | **40/40** |

**40/40 checks passed. No failures.**

## Daily Reflection

Day 20 strengthened my understanding of linked lists and pointer manipulation. I learned how the dummy node technique simplifies merging and how Floyd's Cycle Detection identifies cycles using constant auxiliary space.

The focus was on understanding how pointers move, how nodes connect, and how choosing the right technique improves efficiency.

---

**Progress:** 20/100 Days Completed  
**Problems Solved:** 40/200  
**Completion:** 20%

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving