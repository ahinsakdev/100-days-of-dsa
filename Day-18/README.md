# Day 18 — 100 Days of DSA 🚀

**Date:** December 18, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Day 18 focused on two challenging stack problems: evaluating mathematical expressions with nested parentheses and efficiently finding the largest rectangular area in a histogram using a monotonic stack.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 224 | [Basic Calculator](https://leetcode.com/problems/basic-calculator/) | Hard | String, Stack, Recursion |
| 84 | [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) | Hard | Array, Stack, Monotonic Stack |

---

## Problem 1: Basic Calculator

**LeetCode 224 — Hard**

### Problem Statement

Given a string representing a mathematical expression containing digits, `+`, `-`, parentheses, and spaces, evaluate the expression and return its result.

### Approaches Explored

| Approach | Time Complexity | Auxiliary Space |
|---|---:|---:|
| Brute Force — Repeated Parentheses Evaluation | O(n²) | O(n) |
| Optimized — Single-Pass Stack | O(n) | O(n) |

### Approach 1: Brute Force

- Remove unnecessary whitespace from the expression.
- Find the innermost pair of parentheses.
- Evaluate the expression inside those parentheses.
- Replace the evaluated expression with its result.
- Repeat until no parentheses remain.
- Evaluate the final expression.

Repeated string scanning and replacement can result in O(n²) time complexity.

### Approach 2: Optimized — Single-Pass Stack

- Traverse the expression character by character.
- Build multi-digit numbers while processing digits.
- Maintain the current result and arithmetic sign.
- When encountering `(`, push the previous result and sign onto the stack.
- When encountering `)`, evaluate the current expression and combine it with the saved result.
- Ignore whitespace during evaluation.

Each character is processed once, resulting in O(n) time complexity.

### Key Concepts

- Stack-based expression evaluation
- Nested parentheses
- Unary positive and negative signs
- Multi-digit number handling
- Maintaining previous calculation context
- Single-pass expression parsing

---

## Problem 2: Largest Rectangle in Histogram

**LeetCode 84 — Hard**

### Problem Statement

Given an array of non-negative integers representing histogram bar heights, find the area of the largest rectangle that can be formed within the histogram.

### Approaches Explored

| Approach | Time Complexity | Auxiliary Space |
|---|---:|---:|
| Brute Force — Expanding Every Rectangle | O(n²) | O(1) |
| Optimized — Monotonic Increasing Stack | O(n) | O(n) |

### Approach 1: Brute Force

- Consider every bar as the starting position of a rectangle.
- Expand the rectangle towards the right.
- Maintain the minimum height encountered during expansion.
- Calculate the rectangle width using the current and starting indices.
- Calculate the area using minimum height multiplied by width.
- Update the maximum area whenever a larger rectangle is found.

The nested loops result in O(n²) time complexity.

### Approach 2: Optimized — Monotonic Increasing Stack

- Maintain a stack of histogram bar indices in increasing height order.
- Traverse the histogram from left to right.
- When a shorter bar is encountered, pop taller bars from the stack.
- Treat each popped bar as the height of a potential maximum rectangle.
- Calculate the rectangle width using the current index and the previous smaller element.
- Update the maximum rectangle area.
- Use a virtual zero-height bar at the end to process all remaining elements.

Each index is pushed and popped at most once, resulting in O(n) time complexity.

### Key Concepts

- Monotonic increasing stack
- Previous smaller element
- Next smaller element
- Index-based stack operations
- Rectangle width and area calculation
- Sentinel element technique
- Amortized time complexity

---

## Key Learnings

1. A stack can preserve previous calculation states while evaluating nested mathematical expressions.
2. Handling unary signs correctly is important when evaluating expressions with nested parentheses.
3. Repeated string operations can increase time complexity even when the evaluation of an individual expression is efficient.
4. Monotonic stacks help efficiently identify boundaries for elements.
5. The previous smaller element determines the left boundary of a histogram rectangle.
6. The current smaller element determines the right boundary when processing a popped bar.
7. A virtual sentinel element helps process all remaining stack elements without additional cleanup logic.
8. Each element being pushed and popped at most once can reduce an O(n²) solution to O(n).

## Complexity Summary

| Problem | Brute Force | Optimized |
|---|---:|---:|
| Basic Calculator | O(n²) | O(n) |
| Largest Rectangle in Histogram | O(n²) | O(n) |

## Test Results

| Problem | Test Cases | Brute Force | Optimized |
|---|---:|---:|---:|
| Basic Calculator | 10 | 10/10 Passed | 10/10 Passed |
| Largest Rectangle in Histogram | 10 | 10/10 Passed | 10/10 Passed |
| **Total** | **20** | **20/20 Passed** | **20/20 Passed** |

**Total test checks: 40/40 Passed** ✅

## File Structure

```text
Day-18/
├── README.md
├── basic-calculator.js
└── largest-rectangle-in-histogram.js
```

## Daily Reflection

Day 18 strengthened my understanding of stack-based expression evaluation and monotonic stack patterns.

The biggest takeaway was learning how a stack can preserve calculation context for nested expressions and how monotonic stacks can efficiently identify the boundaries required to calculate the largest histogram rectangle.

Both problems demonstrated how choosing the right data structure can significantly improve problem-solving efficiency.

**Day 18 completed successfully!**

**Progress: 18/100 Days | 36/200 Problems**

---

#100DaysOfDSA #JavaScript #LeetCode #DataStructures #Stack #MonotonicStack #ProblemSolving