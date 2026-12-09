# Day 09 — 100 Days of DSA 🚀

**Date:** December 9, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on two important prefix sum problems using Hash Maps. The goal was to understand how maintaining previous prefix information can help find the longest balanced subarray and count subarrays with a given sum efficiently.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 01 | [Contiguous Array](https://leetcode.com/problems/contiguous-array/) | Medium | Array, Hash Map, Prefix Sum |
| 02 | [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | Medium | Array, Hash Map, Prefix Sum |

## 1. Contiguous Array

**Problem:** Given a binary array, return the maximum length of a contiguous subarray with an equal number of 0s and 1s.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Checking All Subarrays) | O(n²) | O(1) |
| 2 | Prefix Sum + Hash Map | O(n) | O(n) |

**Key Concepts:**
- Transforming 0 into -1 and keeping 1 as +1.
- Understanding running balance and prefix sum.
- Equal numbers of 0s and 1s produce a balance of zero.
- Using a Hash Map to store the earliest index of each balance.
- Initializing the map with `0 → -1` to handle subarrays starting at index 0.
- Finding the longest subarray when the same balance appears again.
- Understanding why storing the earliest occurrence maximizes subarray length.
- Reducing repeated subarray calculations using prefix information.

**Optimal Approach:** Prefix Sum + Hash Map (Earliest Index)

## 2. Subarray Sum Equals K

**Problem:** Given an integer array and an integer `k`, return the total number of continuous subarrays whose sum equals `k`.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Brute Force (Checking All Subarrays) | O(n²) | O(1) |
| 2 | Prefix Sum + Hash Map Frequency | O(n) | O(n) |

**Key Concepts:**
- Understanding prefix sums and running sums.
- Using the relationship `currentPrefixSum - previousPrefixSum = k`.
- Looking up `currentPrefixSum - k` in a Hash Map.
- Storing the frequency of previously encountered prefix sums.
- Initializing the map with `0 → 1` to count subarrays starting at index 0.
- Counting multiple valid subarrays ending at the same index.
- Handling negative numbers and zero-sum subarrays.
- Understanding why a sliding window is not generally suitable when negative numbers are present.

**Optimal Approach:** Prefix Sum + Hash Map Frequency

## 💡 Key Learnings

1. Prefix Sum helps solve subarray problems without repeatedly calculating the sum of every range.
2. Transforming 0 into -1 converts the equal-zero-and-one condition into a zero-sum subarray problem.
3. In Contiguous Array, storing the earliest index of a prefix balance helps maximize the subarray length.
4. Initializing the balance map with `0 → -1` handles subarrays beginning at index 0.
5. In Subarray Sum Equals K, the difference between two prefix sums determines whether a subarray has the target sum.
6. Storing prefix sum frequencies allows us to count multiple valid subarrays efficiently.
7. Initializing the frequency map with `0 → 1` handles subarrays whose sum equals `k` from the beginning.
8. The same Prefix Sum + Hash Map pattern can solve different problems by changing what the map stores: earliest index or frequency.

## 📊 Day 09 Complexity Summary

| Problem | Optimal Time | Space |
|---|---|---|
| Contiguous Array | O(n) | O(n) |
| Subarray Sum Equals K | O(n) | O(n) |

## 📂 Files

```text
Day-09/
├── README.md
├── contiguous-array.js
└── subarray-sum-equals-k.js
```

Each JavaScript file contains brute-force and optimized approaches, complexity analysis, and test cases.

## 🎯 Daily Reflection

Today's biggest takeaway was understanding how Prefix Sum and Hash Maps work together to solve subarray problems efficiently.

In Contiguous Array, storing the earliest occurrence of a balance helped find the longest valid subarray. In Subarray Sum Equals K, storing prefix sum frequencies helped count all valid subarrays in linear time.

Both problems use the same underlying pattern, but the information stored in the Hash Map changes depending on the objective.

**Day 09 completed!**

One day at a time. Two problems at a time. Consistency over perfection.

---

**Progress:** 9 / 100 Days  
**Problems Solved:** 18 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving