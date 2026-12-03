# Day 03 — Greedy & Boyer-Moore Voting 🚀

Today I solved two array problems that introduced important problem-solving techniques: Greedy Algorithms and Boyer-Moore Voting.

## 📌 Problems

| # | Problem | Difficulty | LeetCode |
|---|---|---|---|
| 1 | Best Time to Buy and Sell Stock | Easy | [LeetCode 121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) |
| 2 | Majority Element | Easy | [LeetCode 169](https://leetcode.com/problems/majority-element/) |

---

## 1. Best Time to Buy and Sell Stock

**Problem:** Find the maximum profit possible by buying a stock on one day and selling it on a future day.

### Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force | O(n²) | O(1) |
| Greedy — One Pass | O(n) | O(1) |
| Dynamic Programming | O(n) | O(n) |

### Key Learnings

- Explored all possible buy-and-sell combinations using brute force.
- Learned to track the minimum price seen so far.
- Used a greedy strategy to calculate the maximum profit in one traversal.
- Understood the DP state transition for maximum profit.
- Learned how the greedy approach provides a space-optimized solution.

**Key Pattern:** Greedy State Tracking

---

## 2. Majority Element

**Problem:** Find the element that appears more than `n / 2` times in an array. The majority element is guaranteed to exist.

### Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force | O(n²) | O(1) |
| Hash Map | O(n) average | O(n) |
| Sorting | O(n log n) | O(n) |
| Boyer-Moore Voting | O(n) | O(1) |

### Key Learnings

- Practiced frequency counting using nested loops.
- Used a Hash Map to track element frequencies.
- Understood why the middle element of a sorted array must be the majority element.
- Learned the Boyer-Moore Voting Algorithm.
- Understood the cancellation principle behind majority voting.
- Explored candidate verification when a majority element is not guaranteed.

**Key Pattern:** Boyer-Moore Voting / Frequency Counting

---

## 📊 Complexity Comparison

### Best Time to Buy and Sell Stock

| Approach | Time | Space |
|---|---|---|
| Brute Force | O(n²) | O(1) |
| Greedy | O(n) | O(1) |
| Dynamic Programming | O(n) | O(n) |

### Majority Element

| Approach | Time | Space |
|---|---|---|
| Brute Force | O(n²) | O(1) |
| Hash Map | O(n) average | O(n) |
| Sorting | O(n log n) | O(n) |
| Boyer-Moore | O(n) | O(1) |

---

## 💡 Key Takeaways

1. Greedy algorithms can solve some optimization problems with a single traversal.
2. Maintaining useful information while traversing an array can eliminate unnecessary nested loops.
3. Dynamic Programming helps express how an optimal answer builds on previous states.
4. Boyer-Moore Voting finds a guaranteed majority element in linear time and constant extra space.
5. Understanding why an algorithm works is more important than memorizing its implementation.

## 📁 Files

```text
Day-03/
│
├── README.md
├── best-time-to-buy-and-sell-stock.js
└── majority-element.js
```

## 🎯 Today's Focus

- Greedy Algorithms
- Dynamic Programming
- Hash Maps
- Sorting
- Boyer-Moore Voting Algorithm
- Time and Space Complexity

**Day 03/100 — Two more problems, two more steps forward!**