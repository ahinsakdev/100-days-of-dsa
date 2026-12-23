# Day 22 — Palindrome Linked List & LRU Cache

**Date:** December 22, 2026  
**Language:** JavaScript  
**Platform:** LeetCode  
**Progress:** 22/100 Days — 44/200 Problems

## Overview

Day 22 focused on strengthening linked list problem-solving skills and understanding how multiple data structures can work together to achieve efficient operations.

Today's problems:

1. [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) — LeetCode 234
2. [LRU Cache](https://leetcode.com/problems/lru-cache/) — LeetCode 146

---

## 1. Palindrome Linked List

**Problem:** Determine whether a singly linked list reads the same forward and backward.

### Approach 1: Brute Force — Array Conversion

- Traverse the linked list and store its values in an array.
- Use two pointers, one at the beginning and one at the end.
- Compare corresponding values.
- If any pair differs, return `false`.
- Otherwise, return `true`.

| Complexity | Analysis |
|---|---|
| Time | O(n) |
| Auxiliary Space | O(n) |

### Approach 2: Optimized — Slow/Fast Pointers

- Use slow and fast pointers to find the middle of the linked list.
- Reverse the second half of the list.
- Compare the first half with the reversed second half.
- If all corresponding values match, the list is a palindrome.
- Restore the second half to preserve the original linked list.

| Complexity | Analysis |
|---|---|
| Time | O(n) |
| Auxiliary Space | O(1) |

### Key Concepts

- Slow and fast pointers
- Linked list reversal
- Two-pointer comparison
- In-place modification and restoration

---

## 2. LRU Cache

**Problem:** Design a Least Recently Used (LRU) cache that supports `get` and `put` operations in O(1) average time.

### Approach 1: Brute Force — Map + Array

- Use a Map to store key-value pairs.
- Maintain an array to track usage order.
- Move accessed or updated keys to the end.
- Remove the oldest key when capacity is exceeded.

| Complexity | Analysis |
|---|---|
| Time | O(n) per operation |
| Auxiliary Space | O(capacity) |

### Approach 2: Optimized — Map + Doubly Linked List

Use two data structures:

- **Map:** Provides O(1) average-time access to nodes by key.
- **Doubly Linked List:** Supports O(1) insertion, removal and movement of nodes.

Implementation strategy:

1. Create dummy head and tail nodes.
2. Keep the most recently used node near the head.
3. Keep the least recently used node near the tail.
4. On `get`, find the node using the Map and move it to the front.
5. On `put`, update or insert the node and move it to the front.
6. If capacity is exceeded, remove the node before the tail and delete its key from the Map.

| Complexity | Analysis |
|---|---|
| Time | O(1) average per operation |
| Auxiliary Space | O(capacity) |

### Key Concepts

- JavaScript Map
- Doubly linked lists
- Hash-based lookup
- LRU eviction policy
- Dummy head and tail nodes
- Data structure combination

---

## Complexity Summary

| Problem | Approach | Time | Auxiliary Space |
|---|---|---|---|
| Palindrome Linked List | Brute Force | O(n) | O(n) |
| Palindrome Linked List | Optimized | O(n) | O(1) |
| LRU Cache | Brute Force | O(n) | O(capacity) |
| LRU Cache | Optimized | O(1) average | O(capacity) |

---

## Test Results

Both problems were tested using 10 test cases per approach.

| Problem | Brute Force | Optimized | Total |
|---|---:|---:|---:|
| Palindrome Linked List | 10/10 | 10/10 | 20/20 |
| LRU Cache | 10/10 | 10/10 | 20/20 |
| **Total** | **20/20** | **20/20** | **40/40** |

**Result: All 40 test checks passed successfully.**

---

## File Structure

```text
Day-22/
├── palindrome-linked-list.js
├── lru-cache.js
└── README.md
```

## Key Learnings

- Learned how to check whether a linked list is a palindrome without using extra array space.
- Practiced finding the middle of a linked list and reversing its second half.
- Understood how a Map provides efficient key-based lookup.
- Learned how a doubly linked list makes node removal and repositioning efficient.
- Understood how combining a Map and doubly linked list enables O(1) average-time LRU Cache operations.
- Improved the ability to select appropriate data structures based on time complexity requirements.

## Daily Reflection

Day 22 was a valuable exercise in understanding how data structures work together.

The Palindrome Linked List problem strengthened my understanding of linked list manipulation, while LRU Cache taught me how to combine a Map and doubly linked list to design an efficient real-world data structure.

The biggest takeaway: choosing the right combination of data structures can significantly improve performance.

**22 Days Completed — 44/200 Problems Solved.**

Two problems a day. Consistency over perfection.

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving