# Day 01 — 100 Days of DSA 🚀

**Date:** December 1, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today marks the beginning of my 100 Days of DSA challenge. My goal is to solve two problems every day while improving my problem-solving skills, understanding different approaches, and recognizing common DSA patterns.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 01 | [Two Sum](https://leetcode.com/problems/two-sum/) | Easy | Array, Hash Map, Two Pointers |
| 02 | [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) | Easy | Array, Hash Set, Sorting |

## 1. Two Sum

**Problem:** Given an array of integers and a target, return the indices of two numbers whose sum equals the target.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Nested Loops) | O(n²) | O(1) |
| 2 | Sorting + Two Pointers | O(n log n) | O(n) |
| 3 | Hash Map | O(n) average | O(n) |

**Key Concepts:**
- Nested loops and pair comparison.
- Sorting and two-pointer technique.
- Complement calculation.
- JavaScript Map for efficient lookups.
- Preserving original indices after sorting.

**Optimal Approach:** Hash Map

## 2. Contains Duplicate

**Problem:** Given an integer array, determine whether any value appears at least twice.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Nested Loops) | O(n²) | O(1) |
| 2 | Sorting | O(n log n) | O(n) |
| 3 | Hash Set | O(n) average | O(n) |
| 4 | Set Size Alternative | O(n) average | O(n) |

**Key Concepts:**
- Comparing array elements.
- Detecting adjacent duplicates after sorting.
- JavaScript Set and uniqueness.
- Efficient membership checking.
- Comparing Set size with array length.

**Optimal Approach:** Hash Set

## 💡 Key Learnings

1. Hashing can significantly reduce the time complexity of array problems.
2. A Hash Map stores key-value pairs, while a Hash Set stores unique values.
3. Two pointers are useful when working with sorted arrays.
4. Sorting changes original indices, so additional tracking may be necessary.
5. JavaScript `Map` and `Set` provide efficient average-time lookups.
6. Choosing the right data structure can improve solution efficiency.

## 📊 Day 01 Complexity Summary

| Problem | Optimal Time | Space |
|---|---|---|
| Two Sum | O(n) average | O(n) |
| Contains Duplicate | O(n) average | O(n) |

## 📂 Files

```text
Day-01/
├── README.md
├── two-sum.js
└── contains-duplicate.js
```

Each JavaScript file contains multiple approaches, complexity analysis, and test cases.

## 🎯 Daily Reflection

Today's biggest takeaway was understanding how hashing helps eliminate repeated searching.

Instead of checking every possible pair or repeatedly scanning an array, we can use Hash Maps and Hash Sets to solve problems more efficiently.

**Day 01 completed!**

One day at a time. One problem at a time. Consistency over perfection.

---

**Progress:** 1 / 100 Days  
**Problems Solved:** 2 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode