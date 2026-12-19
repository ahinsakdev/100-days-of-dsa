# Day 19 — 100 Days of DSA 🚀

**Date:** December 19, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on strengthening stack-based problem solving, frequency tracking, and substring validation. Both problems explored how choosing the right data structures can significantly improve time complexity.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Maximum Frequency Stack](https://leetcode.com/problems/maximum-frequency-stack/) | Hard | Stack, Hash Map, Frequency Counting |
| 2 | [Longest Valid Parentheses](https://leetcode.com/problems/longest-valid-parentheses/) | Hard | String, Stack, Dynamic Programming |

---

## 1. Maximum Frequency Stack

**Problem:** Design a stack-like data structure that supports pushing integers and popping the most frequent element. If multiple elements have the same maximum frequency, return the most recently pushed element.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Array + Frequency Map + Backward Search | Push: O(1), Pop: O(n) | O(n) |
| Optimized | Frequency Groups + Hash Maps | Push: O(1), Pop: O(1) | O(n) |

**Key Concepts:**
- Hash Map for tracking element frequencies.
- Backward traversal to resolve frequency ties by recency.
- Grouping elements according to their frequencies.
- Maintaining the current maximum frequency.
- Using stacks within frequency groups for LIFO ordering.

**Optimal Approach:**

Maintain a frequency Map, a second Map containing stacks grouped by frequency, and a variable tracking the maximum frequency.

During push, increment the element's frequency and place it into the corresponding frequency group. During pop, remove the most recently pushed element from the maximum-frequency group and update its frequency.

This allows both push and pop operations to run in O(1) time.

---

## 2. Longest Valid Parentheses

**Problem:** Given a string containing only opening and closing parentheses, find the length of the longest valid (well-formed) parentheses substring.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Generate and Validate Substrings | O(n³) | O(n) |
| Optimized | Stack of Indices | O(n) | O(n) |

**Key Concepts:**
- Generating even-length substrings.
- Validating parentheses using a balance counter.
- Stack-based index tracking.
- Initializing the stack with `-1` as a base index.
- Calculating valid substring lengths using index differences.
- Handling unmatched closing parentheses.

**Optimal Approach:**

Initialize a stack with `-1` to represent the base index. Traverse the string and push opening-parenthesis indices onto the stack.

When encountering a closing parenthesis, pop the stack. If the stack becomes empty, push the current index as the new base. Otherwise, calculate the valid substring length using the current index and the stack's top index.

This approach processes the string in O(n) time.

---

## 💡 Key Learnings

1. Hash Maps combined with frequency groups can achieve O(1) push and pop operations.
2. Frequency-based problems may require tracking both frequency and insertion order.
3. Backward traversal helps resolve ties when the most recently pushed element must be selected.
4. A stack of indices simplifies finding valid substring lengths.
5. Initializing a stack with `-1` provides a useful boundary for calculating substring lengths.
6. Choosing the right data structure can transform an inefficient brute-force solution into an optimized approach.

## 📊 Day 19 Complexity Summary

| Problem | Brute Force | Optimized |
|---|---|---|
| Maximum Frequency Stack | Push: O(1), Pop: O(n) | Push: O(1), Pop: O(1) |
| Longest Valid Parentheses | O(n³) | O(n) |

## 📂 Files

```text
Day-19/
├── README.md
├── maximum-frequency-stack.js
└── longest-valid-parentheses.js
```

Each JavaScript file contains:
- Multiple approaches where applicable.
- Time and auxiliary-space complexity analysis.
- Test cases covering standard and edge scenarios.
- A test runner comparing each approach against expected outputs.

## 🎯 Daily Reflection

Today's problems reinforced two important problem-solving ideas:

- Combine Hash Maps and Stacks to efficiently manage frequency and insertion order.
- Use index-based stack tracking to identify valid substring boundaries in linear time.

Understanding how data structures work together is essential for solving more complex problems efficiently.

**Day 19 completed!**

Two problems a day. Consistency over perfection. 🚀

**Progress:** 19 / 100 Days  
**Problems Solved:** 38 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving