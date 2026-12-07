# Day 07 — 100 Days of DSA 🚀

**Date:** December 7, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on two important problem-solving patterns: Sorting with Two Pointers and Interval Merging. The goal was to understand how sorting and efficient traversal can reduce unnecessary operations and improve time complexity.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 01 | [3Sum](https://leetcode.com/problems/3sum/) | Medium | Array, Sorting, Two Pointers, Hash Set |
| 02 | [Insert Interval](https://leetcode.com/problems/insert-interval/) | Medium | Array, Intervals, Sorting, Merging |

## 1. 3Sum

**Problem:** Given an integer array, return all unique triplets whose sum equals zero.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Three Nested Loops + Set) | O(n³) | O(k) |
| 2 | Sorting + Two Pointers | O(n²) | O(n) |

**Key Concepts:**
- Generating all possible triplets using nested loops.
- Sorting triplets to maintain a consistent representation.
- Using a Set to eliminate duplicate triplets.
- Sorting the input array to enable the two-pointer technique.
- Moving pointers based on the current sum.
- Skipping duplicate values to generate unique triplets.
- Using early termination when the fixed element becomes positive.

**Optimal Approach:** Sorting + Two Pointers

## 2. Insert Interval

**Problem:** Given a sorted list of non-overlapping intervals and a new interval, insert the new interval and merge all overlapping intervals.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Insert + Sort + Merge | O(n log n) | O(n) |
| 2 | Three-Phase Linear Traversal | O(n) | O(1) auxiliary |

**Key Concepts:**
- Inserting a new interval into an existing interval list.
- Sorting intervals based on their starting values.
- Detecting overlapping intervals.
- Merging intervals using `Math.min()` and `Math.max()`.
- Taking advantage of the already sorted input.
- Processing intervals in three phases: before, overlapping, and after.
- Handling touching interval boundaries correctly.

**Optimal Approach:** Three-Phase Linear Traversal

## 💡 Key Learnings

1. Sorting combined with Two Pointers can reduce the time complexity of triplet problems from O(n³) to O(n²).
2. Duplicate handling is essential when a problem requires unique combinations.
3. A Set can help eliminate duplicate results in brute-force solutions.
4. Understanding the properties of the input can help avoid unnecessary sorting.
5. Sorted intervals can be processed efficiently using a single linear traversal.
6. Boundary conditions are particularly important when solving interval problems.
7. Always consider whether the input needs to be modified or preserved.

## 📊 Day 07 Complexity Summary

| Problem | Optimal Time | Space |
|---|---|---|
| 3Sum | O(n²) | O(n) |
| Insert Interval | O(n) | O(1) auxiliary |

## 📂 Files

```text
Day-07/
├── README.md
├── 3sum.js
└── insert-interval.js
```

Each JavaScript file contains brute-force and optimized approaches, complexity analysis, and test cases.

## 🎯 Daily Reflection

Today's biggest takeaway was understanding how sorting and input properties can help optimize array problems.

In 3Sum, sorting made it possible to use two pointers instead of checking every possible triplet. In Insert Interval, recognizing that the intervals were already sorted helped eliminate the need for another sorting operation.

**Day 07 completed!**

One day at a time. Two problems at a time. Consistency over perfection.

---

**Progress:** 7 / 100 Days  
**Problems Solved:** 14 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving