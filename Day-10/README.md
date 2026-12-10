
# Day 10 — 100 Days of DSA 🚀

**Date:** December 10, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on strengthening array traversal, hash sets, sorting, and heap-based problem solving. Both problems introduced useful techniques for handling sequences and overlapping intervals efficiently.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) | Medium | Array, Hash Set |
| 2 | [Meeting Rooms II](https://leetcode.com/problems/meeting-rooms-ii/) | Medium | Array, Sorting, Min Heap, Sweep Line |

---

## 1. Longest Consecutive Sequence

**Problem:** Given an unsorted array of integers, return the length of the longest consecutive elements sequence. The algorithm must run in O(n) time.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Linear search using `includes()` | O(n²) average | O(1) |
| Optimized | Hash Set + Sequence Starting Point | O(n) average | O(n) |

**Key Concepts:**
- Hash Set for efficient average O(1) lookups.
- Detecting sequence starting points using `num - 1`.
- Avoiding repeated traversal of the same sequence.
- Handling duplicates naturally with a Set.

**Optimal Approach:**

Store all numbers in a Set. Start counting a sequence only when its previous number does not exist in the Set. This ensures each consecutive sequence is traversed once.

---

## 2. Meeting Rooms II

**Problem:** Given an array of meeting time intervals, return the minimum number of conference rooms required.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Count active meetings at each start time | O(n²) | O(1) |
| Optimized | Sorting + Min Heap | O(n log n) | O(n) |

**Key Concepts:**
- Sorting intervals by starting time.
- Min Heap to track the earliest meeting end time.
- Releasing all rooms whose meetings have ended.
- Reusing rooms when one meeting ends before another starts.
- Tracking the maximum number of simultaneously active meetings.

**Optimal Approach:**

Sort meetings by start time and maintain their end times in a Min Heap. Before processing each meeting, remove all meetings that have already ended. Insert the current meeting's end time and update the maximum heap size.

A custom MinHeap implementation is used to efficiently retrieve and remove the earliest ending meeting.

---

## 💡 Key Learnings

1. Hash Sets can transform repeated linear searches into efficient average O(1) lookups.
2. Identifying sequence starting points prevents unnecessary repeated traversal.
3. Sorting simplifies interval-based problems by processing events chronologically.
4. A Min Heap efficiently tracks the earliest finishing meeting.
5. The heap size represents currently occupied rooms; tracking its maximum gives the minimum rooms required.
6. Meetings can reuse a room when the previous meeting's end time is less than or equal to the next meeting's start time.

## 📊 Day 10 Complexity Summary

| Problem | Brute Force | Optimized |
|---|---|---|
| Longest Consecutive Sequence | O(n²) | O(n) average |
| Meeting Rooms II | O(n²) | O(n log n) |

## 📂 Files

```text
Day-10/
├── README.md
├── longest-consecutive-sequence.js
└── meeting-rooms-ii.js
```

Each JavaScript file contains:
- Multiple approaches where applicable.
- Time and auxiliary-space complexity analysis.
- Test cases covering standard and edge scenarios.
- A test runner comparing each approach against expected outputs.

## 🎯 Daily Reflection

Today's problems reinforced two important problem-solving ideas:

- Use Hash Sets to eliminate unnecessary repeated searches.
- Use the right data structure, such as a Min Heap, to efficiently manage changing state.

Understanding why an optimized approach works is just as important as knowing how to implement it.

**Day 10 completed!**

Two problems a day. Consistency over perfection. 🚀

**Progress:** 10 / 100 Days  
**Problems Solved:** 20 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving
