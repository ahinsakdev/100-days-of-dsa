# Day 02 — 100 Days of DSA 🚀

**Date:** December 2, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Continuing my 100 Days of DSA challenge with two more array problems. Today, I explored different variations of the Two Pointers pattern, focusing on sorted arrays, in-place modifications, and efficient array manipulation.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 01 | [Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/) | Easy | Array, Sorting, Two Pointers |
| 02 | [Move Zeroes](https://leetcode.com/problems/move-zeroes/) | Easy | Array, Two Pointers, In-place Algorithm |

## 1. Squares of a Sorted Array

**Problem:** Given an integer array sorted in non-decreasing order, return an array containing the squares of each number, also sorted in non-decreasing order.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Square + Sort) | O(n log n) | O(n) |
| 2 | Two Pointers (Opposite Direction) | O(n) | O(n) |

**Key Concepts:**
- Understanding sorted arrays with negative and positive numbers.
- Squaring negative numbers and their effect on ordering.
- Comparing elements from both ends of a sorted array.
- Using left and right pointers.
- Building the result array from right to left.
- Optimizing sorting-based solutions with Two Pointers.

**Optimal Approach:** Two Pointers

## 2. Move Zeroes

**Problem:** Given an integer array, move all zeroes to the end while maintaining the relative order of non-zero elements. Modify the original array in-place.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Extra Array) | O(n) | O(n) |
| 2 | Two Pointers (Swap) | O(n) | O(1) |
| 3 | Two Pointers (Overwrite / Compaction) | O(n) | O(1) |

**Key Concepts:**
- Understanding slow-fast pointers.
- In-place array manipulation.
- Maintaining the relative order of non-zero elements.
- Swapping elements using two pointers.
- Array compaction technique.
- Overwriting elements and filling remaining positions with zeroes.
- Optimizing auxiliary space.

**Optimal Approach:** Two Pointers (Swap / Overwrite)

## 💡 Key Learnings

1. The Two Pointers pattern has multiple variations, including opposite-direction and slow-fast pointers.
2. In a sorted array, the largest square can be found by comparing elements at both ends.
3. Filling the result array from right to left helps avoid an additional sorting operation.
4. Slow-fast pointers are useful for in-place array manipulation.
5. Array compaction allows us to move valid elements forward without using extra arrays.
6. Maintaining the relative order of elements is important in array manipulation problems.
7. We can optimize auxiliary space from O(n) to O(1) using in-place techniques.

## 📊 Day 02 Complexity Summary

| Problem | Optimal Time | Space |
|---|---|---|
| Squares of a Sorted Array | O(n) | O(n) |
| Move Zeroes | O(n) | O(1) |

## 📂 Files

```text
Day-02/
├── README.md
├── squares-of-sorted-array.js
└── move-zeroes.js
```

Each JavaScript file contains multiple approaches, complexity analysis, and test cases.

## 🎯 Daily Reflection

Today's biggest takeaway was understanding how different variations of the Two Pointers pattern can optimize array problems.

I learned how opposite-direction pointers help efficiently process sorted arrays and how slow-fast pointers allow us to modify arrays in-place while maintaining element order.

**Day 02 completed!**

One day at a time. One problem at a time. Consistency over perfection.

---

**Progress:** 2 / 100 Days  
**Problems Solved:** 4 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode