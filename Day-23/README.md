# Day 23 — Linked List

**Date:** December 24, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

## Problems Solved

Today, I solved two linked list problems focused on pointer manipulation, two-pointer techniques, and efficient node operations.

### 1. Remove Nth Node From End of List

**Problem:** Given the head of a linked list, remove the nth node from the end and return its head.

**Approach 1: Brute Force — Calculate Length**

- Traverse the linked list to calculate its length.
- Find the position of the node to remove from the beginning.
- Traverse to the previous node and update its `next` pointer.
- Use a dummy node to handle removing the head.

**Complexity:**
- Time: O(n)
- Auxiliary Space: O(1)

**Approach 2: Optimized — Two Pointers**

- Create a dummy node before the head.
- Move the fast pointer n steps ahead.
- Move both fast and slow pointers until fast reaches the last node.
- Remove the target node using the slow pointer.

**Complexity:**
- Time: O(n)
- Auxiliary Space: O(1)

### 2. Swap Nodes in Pairs

**Problem:** Given a linked list, swap every two adjacent nodes and return its head. Nodes must be swapped by changing links, not by changing their values.

**Approach 1: Brute Force — Array of Nodes**

- Traverse the linked list and store node references in an array.
- Swap adjacent node references.
- Reconnect the nodes in the updated order.

**Complexity:**
- Time: O(n)
- Auxiliary Space: O(n)

**Approach 2: Optimized — Pointer Manipulation**

- Create a dummy node before the head.
- Identify the first and second nodes in each pair.
- Update their `next` pointers to swap the nodes.
- Move to the next pair and repeat.

**Complexity:**
- Time: O(n)
- Auxiliary Space: O(1)

## Key Concepts Learned

- Two-pointer technique
- Fast and slow pointers
- Dummy nodes
- Linked list traversal
- Pointer manipulation
- Node deletion
- Swapping adjacent nodes
- In-place linked list operations

## Complexity Summary

| Problem | Approach | Time | Auxiliary Space |
|---|---|---|---|
| Remove Nth Node From End | Brute Force | O(n) | O(1) |
| Remove Nth Node From End | Optimized | O(n) | O(1) |
| Swap Nodes in Pairs | Brute Force | O(n) | O(n) |
| Swap Nodes in Pairs | Optimized | O(n) | O(1) |

## Test Results

| Problem | Brute Force | Optimized | Total |
|---|---:|---:|---:|
| Remove Nth Node From End | 10/10 | 10/10 | 20/20 |
| Swap Nodes in Pairs | 10/10 | 10/10 | 20/20 |
| **Total** | **20/20** | **20/20** | **40/40** |

All test cases passed successfully.

## File Structure

```text
Day-23/
├── README.md
├── remove-nth-node-from-end.js
└── swap-nodes-in-pairs.js
```

## Reflection

Day 23 strengthened my understanding of linked list pointer manipulation.

The most important takeaway was learning how dummy nodes simplify edge cases and how two-pointer techniques allow efficient operations without requiring additional data structures.

**Two problems a day. Consistency over perfection.**

#100DaysOfDSA #JavaScript #DSA #LeetCode #LinkedList