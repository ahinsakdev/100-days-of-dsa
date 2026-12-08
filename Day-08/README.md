
# Day 08 — 100 Days of DSA 🚀

**Date:** December 8, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on two important problem-solving patterns: Backtracking and Interval Merging. The goal was to understand how recursion can systematically explore possible combinations and how sorting can simplify overlapping interval problems.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 01 | [Combination Sum](https://leetcode.com/problems/combination-sum/) | Medium | Array, Backtracking, Recursion, Sorting |
| 02 | [Merge Intervals](https://leetcode.com/problems/merge-intervals/) | Medium | Array, Sorting, Intervals, Greedy |

## 1. Combination Sum

**Problem:** Given an array of distinct integers and a target, return all unique combinations where the chosen numbers sum to the target. Each candidate can be used an unlimited number of times.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Recursive Exploration + Set) | Exponential | O(T/m + k) |
| 2 | Backtracking with Starting Index | Exponential | O(T/m) auxiliary |

**Key Concepts:**
- Exploring possible combinations using recursion.
- Understanding the backtracking pattern.
- Reusing candidates by maintaining the current index.
- Controlling the search space using a starting index.
- Preventing duplicate permutations during generation.
- Using a Set to eliminate duplicate combinations in brute force.
- Applying pruning when a candidate exceeds the remaining target.
- Using `push()` and `pop()` to make and undo recursive choices.

**Optimal Approach:** Backtracking with Starting Index

## 2. Merge Intervals

**Problem:** Given an array of intervals, merge all overlapping intervals and return an array of non-overlapping intervals that cover all the intervals in the input.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Repeated Scanning + Merging) | O(n²) | O(n) |
| 2 | Sorting + Greedy | O(n log n) | O(n) |

**Key Concepts:**
- Understanding overlapping and non-overlapping intervals.
- Sorting intervals based on their starting values.
- Detecting overlaps using interval boundaries.
- Merging intervals using `Math.max()`.
- Handling intervals that share touching boundaries.
- Managing nested and completely overlapping intervals.
- Using a single traversal after sorting.
- Preserving the original input by copying intervals.

**Optimal Approach:** Sorting + Greedy

## 💡 Key Learnings

1. Backtracking helps explore all possible combinations while controlling the search space.
2. A starting index prevents duplicate permutations when generating combinations.
3. Reusing the current index allows unlimited reuse of a candidate.
4. The `push()` and `pop()` pattern is essential for making and undoing recursive choices.
5. Pruning helps avoid exploring branches that cannot produce a valid answer.
6. Sorting intervals makes it possible to detect overlaps through a single traversal.
7. The condition `currentStart <= lastMergedEnd` handles both overlapping and touching intervals.
8. Understanding input properties and constraints helps choose the right optimization strategy.

## 📊 Day 08 Complexity Summary

| Problem | Optimal Time | Space |
|---|---|---|
| Combination Sum | Exponential | O(T/m) auxiliary |
| Merge Intervals | O(n log n) | O(n) |

## 📂 Files

```text
Day-08/
├── README.md
├── combination-sum.js
└── merge-intervals.js
```

Each JavaScript file contains brute-force and optimized approaches, complexity analysis, and test cases.

## 🎯 Daily Reflection

Today's biggest takeaway was understanding how to control the search space in recursive problems and how sorting can simplify interval-related problems.

In Combination Sum, maintaining a starting index helped prevent duplicate permutations while allowing candidates to be reused. In Merge Intervals, sorting made it possible to merge overlapping intervals efficiently through a single traversal.

**Day 08 completed!**

One day at a time. Two problems at a time. Consistency over perfection.

---

**Progress:** 8 / 100 Days  
**Problems Solved:** 16 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving
