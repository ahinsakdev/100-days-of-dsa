# Day 11 — 100 Days of DSA 🚀

**Date:** December 11, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on two important problem-solving patterns: **Two Pointers** and **Greedy Interval Scheduling**. Both problems demonstrate how sorting can simplify a problem and help us build efficient solutions.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 16 | [3Sum Closest](https://leetcode.com/problems/3sum-closest/) | Medium | Array, Sorting, Two Pointers |
| 435 | [Non-Overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) | Medium | Array, Greedy, Sorting, Intervals |

---

## 1. 3Sum Closest

**Problem:** Find three integers in the array whose sum is closest to the given target. Return that sum.

### Approaches

| Approach | Time Complexity | Auxiliary Space |
|---|---:|---:|
| Brute Force — Three Nested Loops | O(n³) | O(1) |
| Sorting + Two Pointers | O(n²) | O(n) |

*The optimized implementation creates a sorted copy of the input array, accounting for O(n) auxiliary space.*

### Key Concepts

- Sorting helps organize the search space.
- Fix one element and use two pointers to find the remaining two.
- If the current sum is smaller than the target, move the left pointer forward.
- If the current sum is greater than the target, move the right pointer backward.
- Track the closest sum throughout the search.
- Return immediately when an exact target sum is found.

### Optimal Approach: Sorting + Two Pointers

1. Create a sorted copy of the input array.
2. Initialize the closest sum using the first three elements.
3. Iterate through the array, fixing one element at a time.
4. Set `left = i + 1` and `right = n - 1`.
5. Calculate the three-element sum and update the closest result.
6. Move the pointers based on whether the sum is smaller or larger than the target.
7. Return the closest sum.

**Important takeaway:** Sorting + Two Pointers reduces the time complexity from O(n³) to O(n²).

---

## 2. Non-Overlapping Intervals

**Problem:** Given a collection of intervals, find the minimum number of intervals to remove so that the remaining intervals do not overlap.

### Approaches

| Approach | Time Complexity | Auxiliary Space |
|---|---:|---:|
| Brute Force — Recursive Backtracking | O(2ⁿ) | O(n) |
| Greedy — Sort by End Time | O(n log n) | O(n) |

*Both implementations create a sorted copy of the intervals. The brute-force approach also uses O(n) recursion space.*

### Key Concepts

- Greedy Algorithm
- Interval Scheduling
- Sorting by End Time
- Overlap Detection
- Maximum Number of Non-Overlapping Intervals

### Optimal Approach: Greedy + Sorting

1. Sort intervals by their ending time.
2. Initialize `previousEnd` to negative infinity.
3. Traverse the sorted intervals.
4. If the current interval starts at or after `previousEnd`, keep it and update `previousEnd`.
5. Otherwise, remove the current interval.
6. Return the total number of removals.

**Why does this work?**

Choosing the interval that finishes earliest leaves as much room as possible for the intervals that follow. This greedy choice maximizes the number of intervals we can keep, which minimizes the number we must remove.

**Important detail:** Use `start >= previousEnd`, not `start > previousEnd`, because intervals that touch at their boundaries do not overlap.

---

## Key Learnings

1. Sorting can transform a complex search problem into a structured traversal.
2. Two Pointers can reduce a three-element search from O(n³) to O(n²).
3. Greedy algorithms make locally optimal choices to achieve a global optimum when the problem has the required greedy structure.
4. In interval scheduling, sorting by end time is the key to maximizing the number of non-overlapping intervals.
5. Always validate expected outputs independently when multiple implementations fail the same test.

## Complexity Summary

| Problem | Brute Force | Optimized |
|---|---|---|
| 3Sum Closest | O(n³) time, O(1) space | O(n²) time, O(n) space |
| Non-Overlapping Intervals | O(2ⁿ) time, O(n) space | O(n log n) time, O(n) space |

## Folder Structure

```text
Day-11/
├── README.md
├── 3sum-closest.js
└── non-overlapping-intervals.js
```

## Daily Reflection

Day 11 reinforced two valuable problem-solving techniques: using sorted data with two pointers and making greedy decisions based on interval end times.

The biggest lesson today was to understand *why* an algorithm works, not simply memorize its implementation.

**Day 11 completed!**  
**Progress: 11/100 Days | 22/200 Problems**

Consistency over perfection. One day at a time. 🚀

#100DaysOfDSA #DSA #JavaScript #LeetCode #ProblemSolving