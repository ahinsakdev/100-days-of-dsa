# Day 24 — 100 Days of DSA 🚀

**Date:** December 25, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on strengthening linked list manipulation, pointer management, and mathematical problem solving. Both problems introduced useful techniques for rearranging linked list nodes in-place and adding large numbers without converting them into regular JavaScript numbers.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Odd Even Linked List](https://leetcode.com/problems/odd-even-linked-list/) | Medium | Linked List, Two Pointers |
| 2 | [Add Two Numbers](https://leetcode.com/problems/add-two-numbers/) | Medium | Linked List, Math, Carry |

---

## 1. Odd Even Linked List

**Problem:** Given the head of a linked list, group all nodes at odd indices together, followed by nodes at even indices. Preserve the relative order of nodes within both groups.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Separate Arrays + Value Rewriting | O(n) | O(n) |
| Optimized | Two Pointers + In-place Node Relinking | O(n) | O(1) |

**Key Concepts:**
- Traversing a linked list using pointers.
- Separating odd-indexed and even-indexed nodes.
- Maintaining the original head of the even-indexed group.
- Reconnecting nodes without creating additional arrays.
- Preserving relative order within both groups.

**Optimal Approach:**

Maintain two pointers: `odd` and `even`. Save the original even head because it will be connected after the last odd node.

Repeatedly connect odd nodes to the next odd node and even nodes to the next even node. Finally, connect the last odd node to the saved even head.

This rearranges the original nodes in-place using O(1) auxiliary space.

---

## 2. Add Two Numbers

**Problem:** Given two non-empty linked lists representing two non-negative integers in reverse order, add the numbers and return their sum as a linked list in reverse order.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | BigInt Conversion + Addition | O(n + m)* | O(n + m) |
| Optimized | Digit-by-Digit Addition + Carry | O(max(n, m)) | O(1)** |

**Key Concepts:**
- Understanding numbers represented by linked lists in reverse order.
- Converting linked list digits into BigInt values.
- Using a dummy node to simplify result-list construction.
- Adding corresponding digits from both lists.
- Managing carry between consecutive digit additions.
- Handling unequal linked list lengths.
- Processing the remaining carry after both lists are exhausted.

**Optimal Approach:**

Create a dummy node to serve as the starting point of the result linked list.

Traverse both input lists simultaneously. At each step, add the current digits along with the previous carry.

Calculate the result digit using `sum % 10` and update the carry using `Math.floor(sum / 10)`.

Continue until both lists are exhausted and no carry remains.

This approach processes each digit once without converting the entire linked lists into numbers.

*BigInt arithmetic has additional costs depending on the number of digits.*

**Auxiliary space excludes the returned result linked list.

---

## 💡 Key Learnings

1. Two-pointer techniques make linked list rearrangement simpler and more efficient.
2. Saving important node references prevents losing access to parts of a linked list.
3. In-place node relinking reduces auxiliary space to O(1).
4. Dummy nodes simplify linked list construction and reduce special-case handling.
5. BigInt can handle integers beyond JavaScript Number's safe integer range.
6. Carry management is essential when adding numbers digit by digit.
7. Processing both linked lists together handles different list lengths naturally.

## 📊 Day 24 Complexity Summary

| Problem | Brute Force | Optimized |
|---|---|---|
| Odd Even Linked List | O(n) time, O(n) space | O(n) time, O(1) space |
| Add Two Numbers | O(n + m)* | O(max(n, m)) time, O(1) auxiliary space |

\* BigInt arithmetic has additional costs depending on the number of digits.

## 📂 Files

```text
Day-24/
├── README.md
├── odd-even-linked-list.js
└── add-two-numbers.js
```

Each JavaScript file contains:
- Multiple approaches where applicable.
- Time and auxiliary-space complexity analysis.
- 10 test cases covering standard and edge scenarios.
- A test runner comparing each approach against expected outputs.
- A summary of passed and failed test cases.

## 🧪 Test Results

| Problem | Brute Force | Optimized | Total |
|---|---|---|---|
| Odd Even Linked List | 10/10 | 10/10 | 20/20 |
| Add Two Numbers | 10/10 | 10/10 | 20/20 |
| **Overall** | **20/20** | **20/20** | **40/40** |

All 40 checks passed successfully.

## 🎯 Daily Reflection

Today's problems reinforced two important problem-solving ideas:

- Use pointer manipulation to rearrange linked list nodes without additional data structures.
- Break complex number addition into smaller digit-by-digit operations using carry.

Understanding how pointers move and how carry propagates is just as important as knowing how to implement the solution.

**Day 24 completed!**

Two problems a day. Consistency over perfection. 🚀

**Progress:** 24 / 100 Days  
**Problems Solved:** 48 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving