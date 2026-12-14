# Day 14 — 100 Days of DSA 🚀

**Date:** December 14, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on strengthening stack-based problem solving and understanding how different pointer techniques can optimize string processing. Both problems explored efficient ways to manage and process data using stacks and two pointers.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Backspace String Compare](https://leetcode.com/problems/backspace-string-compare/) | Easy | String, Stack, Two Pointers |
| 2 | [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | Medium | Array, Math, Stack |

---

## 1. Backspace String Compare

**Problem:** Given two strings `s` and `t`, return `true` if they are equal when both are typed into empty text editors. The `#` character represents a backspace.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Stack Simulation | O(n + m) | O(n + m) |
| Optimized | Two Pointers from Right to Left | O(n + m) | O(1) |

**Key Concepts:**
- Using a Stack to simulate backspace operations.
- Removing the most recently typed character when encountering `#`.
- Traversing strings from right to left using Two Pointers.
- Maintaining skip counters to ignore characters deleted by backspaces.
- Eliminating auxiliary data structures through reverse traversal.

**Optimal Approach:**

Use two pointers starting from the last character of both strings. Maintain separate skip counters to track how many characters should be ignored because of backspaces.

Move each pointer backward, skipping backspaces and the characters they remove. Compare the next valid characters from both strings. If they differ, return `false`. If both strings are fully processed without mismatches, return `true`.

This approach avoids constructing new strings or using stacks, achieving O(1) auxiliary space.

---

## 2. Evaluate Reverse Polish Notation

**Problem:** Given an array of strings representing an arithmetic expression in Reverse Polish Notation, evaluate the expression and return its integer result.

Valid operators are `+`, `-`, `*`, and `/`.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Repeated Operator Evaluation | O(n²) | O(n) |
| Optimized | Stack-Based Evaluation | O(n) | O(n) |

**Key Concepts:**
- Understanding Reverse Polish Notation (Postfix Expression).
- Using a Stack to store operands.
- Evaluating operators as soon as they are encountered.
- Maintaining the correct order of operands during subtraction and division.
- Using `Math.trunc()` to truncate division results toward zero.
- Processing every token exactly once in the optimized approach.

**Optimal Approach:**

Traverse the tokens from left to right. Push numeric operands onto a stack. Whenever an operator appears, pop the second operand first (`b`), followed by the first operand (`a`).

Perform the operation as