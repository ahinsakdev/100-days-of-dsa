# Day 05 — Two Pointers & Array Partitioning 🚀

Today focused on optimizing array problems using two-pointer techniques. I explored how pointer movement can eliminate unnecessary comparisons and how three pointers can partition an array in-place.

## Problems Solved

| # | Problem | Difficulty | Pattern |
|---|---|---|---|
| 1 | [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | Medium | Two Pointers, Greedy |
| 2 | [Sort Colors](https://leetcode.com/problems/sort-colors/) | Medium | Three Pointers, Dutch National Flag |

---

## Problem 1: Container With Most Water

**Pattern:** Two Pointers, Greedy

Find two lines that form a container capable of holding the maximum amount of water.

### Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force | O(n²) | O(1) |
| Two Pointers (Optimal) | O(n) | O(1) |

### Key Learnings

- The container's area is determined by the shorter line and the distance between the lines.
- Starting with pointers at opposite ends gives the maximum possible width.
- Moving the shorter pointer is the key greedy decision.
- Two pointers reduce the time complexity from O(n²) to O(n).

---

## Problem 2: Sort Colors

**Pattern:** Three Pointers, Dutch National Flag

Sort an array containing only 0s, 1s, and 2s in-place, without using the built-in sorting function.

### Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Built-in Sorting | O(n log n) typical | Implementation-dependent |
| Counting Sort | O(n) | O(1) |
| Dutch National Flag (Optimal) | O(n) | O(1) |

### Key Learnings

- Counting sort uses element frequencies to reconstruct the sorted array.
- The Dutch National Flag algorithm uses `low`, `mid`, and `high` pointers.
- Three regions are maintained for 0s, 1s, and 2s, with an unexplored region between them.
- When swapping a 2 with the high pointer, `mid` must not advance because the incoming element is unexplored.
- In-place partitioning achieves O(n) time and O(1) auxiliary space.

---

## Complexity Comparison

| Problem | Brute / Basic Approach | Optimized Approach |
|---|---|---|
| Container With Most Water | O(n²) time | O(n) time, O(1) space |
| Sort Colors | O(n log n) typical built-in sort | O(n) time, O(1) space |

## Key Takeaways

- Pointer movement can eliminate unnecessary comparisons.
- Greedy decisions can reduce a quadratic solution to linear time.
- Three-pointer partitioning is useful for in-place array rearrangement.
- Understanding loop invariants makes pointer-based algorithms easier to reason about.

## Files

```text
Day-05/
├── README.md
├── container-with-most-water.js
└── sort-colors.js
```

## Today's Focus

- Two Pointers
- Greedy Algorithm
- Three Pointers
- Counting Sort
- Dutch National Flag Algorithm
- In-place Array Partitioning

---

**Day 05 of 100 — Two problems, consistent learning, and stronger problem-solving skills.**