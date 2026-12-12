# Day 12 — 100 Days of DSA 🚀

**Date:** December 12, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on two important problems involving intervals, heaps, and sliding windows. The goal was to understand how a Min Heap can efficiently process multiple sorted schedules and how a Monotonic Deque can optimize sliding-window maximum queries.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 01 | [Employee Free Time](https://leetcode.com/problems/employee-free-time/) | Hard | Array, Intervals, Sorting, Min Heap, K-Way Merge |
| 02 | [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) | Hard | Array, Sliding Window, Queue, Monotonic Deque |

## 1. Employee Free Time

**Problem:** Given the schedules of multiple employees, find all finite intervals during which every employee is free.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Flatten + Sort + Find Gaps | O(N log N) | O(N) |
| 2 | K-Way Merge + Min Heap | O(N log k) | O(k) |

**Key Concepts:**
- Understanding intervals and overlapping schedules.
- Flattening multiple employee schedules into a single collection.
- Sorting intervals by their starting time.
- Tracking the maximum ending time of merged busy intervals.
- Identifying free intervals when the next interval starts after the previous busy period ends.
- Understanding how a Min Heap processes the earliest interval efficiently.
- Using K-Way Merge to combine multiple already-sorted schedules.
- Maintaining one current interval per employee in the Min Heap.
- Processing the next interval from the employee whose interval was removed.
- Handling empty schedules, nested intervals, overlapping intervals, and touching boundaries.

**Optimal Approach:** K-Way Merge + Min Heap

## 2. Sliding Window Maximum

**Problem:** Given an integer array and a window size `k`, return the maximum value in every contiguous window of size `k`.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Checking Every Window) | O(n × k) | O(1) |
| 2 | Sliding Window + Monotonic Deque | O(n) | O(k) |

**Key Concepts:**
- Understanding fixed-size sliding windows.
- Calculating the maximum element in every window.
- Understanding why repeatedly scanning every window is inefficient.
- Maintaining indices instead of values inside the deque.
- Keeping deque elements in decreasing order of their corresponding array values.
- Removing expired indices from the front of the deque.
- Removing smaller or equal elements from the back because they cannot become future maximums.
- Accessing the current window maximum from the front of the deque.
- Understanding why every index enters and leaves the deque at most once.
- Using amortized analysis to understand the O(n) time complexity.

**Optimal Approach:** Sliding Window + Monotonic Deque

## 💡 Key Learnings

1. A Min Heap helps efficiently retrieve the smallest starting interval when processing multiple sorted schedules.
2. K-Way Merge is useful when combining multiple already-sorted collections without sorting everything again.
3. Tracking the maximum ending boundary helps identify free intervals between overlapping schedules.
4. In Employee Free Time, processing one interval per employee in a Min Heap improves the time complexity to O(N log k).
5. A Monotonic Deque maintains only useful candidates for the maximum element in each sliding window.
6. Storing indices instead of values makes it possible to identify and remove elements that have expired from the window.
7. Removing smaller elements from the back of the deque prevents unnecessary comparisons in future windows.
8. Each array index is inserted and removed at most once, resulting in O(n) amortized time complexity.
9. Choosing the right data structure can significantly improve an otherwise inefficient solution.

## 📊 Day 12 Complexity Summary

| Problem | Optimal Time | Space |
|---|---|---|
| Employee Free Time | O(N log k) | O(k) |
| Sliding Window Maximum | O(n) | O(k) |

## 📂 Files

```text
Day-12/
├── README.md
├── employee-free-time.js
└── sliding-window-maximum.js
```

Each JavaScript file contains brute-force and optimized approaches, complexity analysis, and test cases.

## 🎯 Daily Reflection

Today's biggest takeaway was understanding how Heaps and Deques help optimize problems involving intervals and sliding windows.

In Employee Free Time, the Min Heap helped process multiple sorted employee schedules efficiently using K-Way Merge. In Sliding Window Maximum, the Monotonic Deque helped maintain the maximum candidate for every window without repeatedly scanning the entire window.

Both problems reinforced an important problem-solving lesson: maintaining only the information needed for the next decision can significantly improve algorithm efficiency.

**Day 12 completed!**

One day at a time. Two problems at a time. Consistency over perfection.

---

**Progress:** 12 / 100 Days  
**Problems Solved:** 24 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving