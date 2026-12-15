# Day 15 — 100 Days of DSA 🚀

**Date:** December 15, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Day 15 focused on two important stack problems: designing a stack with constant-time minimum retrieval and using a monotonic stack to efficiently solve the Next Greater Element pattern.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 155 | [Min Stack](https://leetcode.com/problems/min-stack/) | Medium | Stack, Design, Auxiliary Stack |
| 739 | [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) | Medium | Array, Stack, Monotonic Stack |

---

## Problem 1: Min Stack

**LeetCode 155 — Medium**

### Problem Statement

Design a stack that supports `push`, `pop`, `top`, and `getMin` operations, with all operations running in O(1) time.

### Approaches Explored

| Approach | Time Complexity | Auxiliary Space |
|---|---:|---:|
| Brute Force — Single Stack | O(n) for `getMin()` | O(1) |
| Optimized — Two Stacks | O(1) for all operations | O(n) |

### Approach 1: Brute Force

- Maintain a single stack for all values.
- Perform normal stack operations in constant time.
- Traverse the stack whenever `getMin()` is called.
- Finding the minimum takes O(n) time.

### Approach 2: Optimized — Two Stacks

Maintain two stacks:

- `stack`: Stores all pushed elements.
- `minStack`: Tracks minimum values.

**Key logic:**

1. Push every value into the main stack.
2. Push into `minStack` when it is empty or the new value is less than or equal to its top.
3. When popping, remove the value from `minStack` if it matches the removed main-stack value.
4. Return the top of `minStack` for `getMin()`.

### Key Concepts

- Auxiliary data structures
- Stack operations
- Tracking minimum values
- Handling duplicate minimum values
- Maintaining O(1) query operations

---

## Problem 2: Daily Temperatures

**LeetCode 739 — Medium**

### Problem Statement

Given an array of daily temperatures, return an array where each position represents the number of days to wait until a warmer temperature. Return `0` if no warmer future day exists.

### Approaches Explored

| Approach | Time Complexity | Auxiliary Space |
|---|---:|---:|
| Brute Force — Nested Loops | O(n²) | O(1) |
| Optimized — Monotonic Decreasing Stack | O(n) | O(n) |

### Approach 1: Brute Force

- Iterate through every day's temperature.
- Search subsequent days for the first warmer temperature.
- Calculate the distance between the two indices.
- Stop searching once a warmer temperature is found.

### Approach 2: Optimized — Monotonic Decreasing Stack

- Maintain a stack of unresolved day indices.
- Process temperatures from left to right.
- When the current temperature is greater than the temperature at the stack's top index, pop that index.
- Calculate the waiting days using the difference between the current and previous indices.
- Push the current index onto the stack.

Each index is pushed once and popped at most once, resulting in O(n) time complexity.

### Key Concepts

- Monotonic decreasing stack
- Next Greater Element pattern
- Index-based stack operations
- Resolving multiple previous elements
- Amortized time complexity

---

## Key Learnings

1. An auxiliary stack can maintain additional information without slowing down normal stack operations.
2. Duplicate minimum values must be tracked correctly in Min Stack.
3. Monotonic stacks are useful for Next Greater Element problems.
4. Storing indices helps calculate distances between elements.
5. A `while` loop can resolve multiple previous elements in a single iteration.
6. Nested loops do not always imply O(n²); amortized analysis is important.
7. Each element being pushed and popped at most once can lead to O(n) total processing.

## Complexity Summary

| Problem | Brute Force | Optimized |
|---|---:|---:|
| Min Stack | O(n) `getMin()` | O(1) all operations |
| Daily Temperatures | O(n²) | O(n) |

## Test Results

| Problem | Test Cases | Brute Force | Optimized |
|---|---:|---:|---:|
| Min Stack | 6 | 6/6 Passed | 6/6 Passed |
| Daily Temperatures | 11 | 11/11 Passed | 11/11 Passed |
| **Total** | **17** | **17/17 Passed** | **17/17 Passed** |

## File Structure

```text
Day-15/
├── README.md
├── min-stack.js
└── daily-temperatures.js
```

## Daily Reflection

Day 15 strengthened my understanding of stack design and monotonic stack patterns.

The biggest takeaway was learning how to maintain useful information in an auxiliary stack and how to use a monotonic stack to reduce a nested-loop solution from O(n²) to O(n).

**Day 15 completed successfully!**

**Progress: 15/100 Days | 30/200 Problems**

---

#100DaysOfDSA #JavaScript #LeetCode #DataStructures #Stack #MonotonicStack #ProblemSolving