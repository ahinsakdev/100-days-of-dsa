# Day 17 — 100 Days of DSA 🚀

**Date:** December 17, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on expression evaluation, operator precedence, stack-based processing, and the two-pointer technique for solving an array problem efficiently.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | Basic Calculator II | Medium | String, Stack, Math |
| 2 | Trapping Rain Water | Hard | Array, Two Pointers, Prefix/Suffix |

---

## 1. Basic Calculator II

**Problem:** Evaluate a mathematical expression containing non-negative integers, addition, subtraction, multiplication, division, and spaces. Multiplication and division have higher precedence than addition and subtraction.

### Approaches

| Approach | Technique | Time | Auxiliary Space |
|---|---|---:|---:|
| Brute Force | Tokenization + repeated precedence evaluation | O(n²) | O(n) |
| Optimized | Single-pass stack evaluation | O(n) | O(n) |

### Key Concepts

- Operator precedence.
- Parsing multi-digit numbers.
- Stack-based expression evaluation.
- Handling whitespace.
- `Math.trunc()` for division toward zero.
- Array mutation and index management with `splice()`.

### Optimal Approach

Process the expression from left to right while tracking the current number and previous operator.

- `+`: Push the number.
- `-`: Push its negative value.
- `*`: Multiply the previous stack value.
- `/`: Divide the previous stack value and truncate toward zero.

Finally, sum the stack to obtain the result.

---

## 2. Trapping Rain Water

**Problem:** Given an elevation map represented by an array of heights, calculate how much rainwater can be trapped between the bars.

### Approaches

| Approach | Technique | Time | Auxiliary Space |
|---|---|---:|---:|
| Brute Force | Find left and right maximum for every index | O(n²) | O(1) |
| Better | Prefix and suffix maximum arrays | O(n) | O(n) |
| Optimized | Two pointers with running maximums | O(n) | O(1) |

### Key Concepts

- Left and right maximum boundaries.
- Water level calculation.
- Prefix and suffix maximum arrays.
- Two-pointer technique.
- Constant-space optimization.

### Optimal Approach

Maintain two pointers, one at each end of the elevation map, along with `leftMax` and `rightMax`.

Process the side with the smaller boundary height. Its maximum boundary determines how much water can be trapped at that position.

This achieves linear time complexity with constant auxiliary space.

---

## Key Learnings

1. Understood how operator precedence can be implemented without using `eval()`.
2. Practiced parsing mathematical expressions and handling multi-digit numbers.
3. Learned how stacks can simplify expression evaluation.
4. Understood how prefix and suffix maximum arrays help calculate trapped water.
5. Learned why processing the smaller boundary makes the two-pointer solution possible.
6. Compared brute-force, linear-time, and constant-space approaches.

## Complexity Summary

| Problem | Brute Force | Optimized |
|---|---|---|
| Basic Calculator II | O(n²) time, O(n) space | O(n) time, O(n) space |
| Trapping Rain Water | O(n²) time, O(1) space | O(n) time, O(1) space |

## Files

```text
Day-17/
├── README.md
├── basic-calculator-ii.js
└── trapping-rain-water.js
```

Each JavaScript solution includes:
- Multiple approaches.
- Time and auxiliary space complexity.
- Test cases.
- A test runner.
- Console table results and a final test summary.

## Test Results

| Problem | Test Cases | Approach Checks | Result |
|---|---:|---:|---|
| Basic Calculator II | 10 | 20 | Passed |
| Trapping Rain Water | 10 | 30 | Passed |
| **Total** | **20** | **50** | **50/50 Passed** |

## Daily Reflection

Day 17 strengthened my understanding of stacks, mathematical expression evaluation, and two-pointer problem-solving.

The biggest takeaway was learning how to optimize a solution without losing sight of the reasoning behind it.

**Progress:** 17/100 Days Completed  
**Problems Solved:** 34/200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving