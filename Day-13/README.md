# Day 13 — 100 Days of DSA 🚀

**Date:** December 13, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on two important problems involving stacks and queue implementation. The goal was to understand how a Stack helps validate nested brackets and how two stacks can efficiently simulate the FIFO behavior of a Queue.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 01 | [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | Easy | String, Stack, Hash Map |
| 02 | [Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) | Easy | Stack, Queue, Design |

## 1. Valid Parentheses

**Problem:** Given a string containing only the characters `()[]{}`, determine whether the brackets are valid. Every opening bracket must be closed by the same type of bracket, and brackets must be closed in the correct order.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Repeatedly Remove Matching Pairs | O(n²) | O(n) |
| 2 | Stack + Hash Map | O(n) | O(n) |

**Key Concepts:**
- Understanding the Last In, First Out (LIFO) principle.
- Using a Stack to track opening brackets.
- Understanding why the most recently opened bracket must be closed first.
- Using a Hash Map to store matching bracket pairs.
- Checking whether a closing bracket matches the most recent opening bracket.
- Handling unmatched closing brackets and unclosed opening brackets.
- Returning `false` immediately when a bracket mismatch is detected.
- Understanding why the stack must be empty after processing the entire string.
- Handling empty strings, deeply nested brackets, and incorrect bracket ordering.

**Optimal Approach:** Stack + Hash Map

## 2. Implement Queue using Stacks

**Problem:** Implement a First In, First Out (FIFO) Queue using only two Stacks. The implementation should support `push`, `pop`, `peek`, and `empty` operations.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| 1 | Transfer Elements on Every Push | Push: O(n), Pop/Peek: O(1) | O(n) |
| 2 | Two Stacks + Lazy Transfer | Push: O(1), Pop/Peek: O(1) amortized | O(n) |

**Key Concepts:**
- Understanding the Last In, First Out (LIFO) behavior of a Stack.
- Understanding the First In, First Out (FIFO) behavior of a Queue.
- Using two Stacks to simulate Queue operations.
- Maintaining separate input and output stacks.
- Understanding how transferring elements between two stacks reverses their order.
- Using the input stack to handle incoming elements.
- Using the output stack to provide elements in the correct queue order.
- Implementing lazy transfer by moving elements only when the output stack is empty.
- Understanding why unnecessary element transfers can reduce performance.
- Using amortized analysis to explain why each element is transferred at most once.
- Handling interleaved push, pop, peek, and empty operations.

**Optimal Approach:** Two Stacks + Lazy Transfer

## 💡 Key Learnings

1. A Stack follows the LIFO principle, making it useful for problems involving nested structures and reverse-order processing.
2. Valid Parentheses can be efficiently solved using a Stack because the most recently opened bracket must be closed first.
3. A Hash Map simplifies bracket matching by providing direct access to the corresponding opening bracket.
4. Two Stacks can simulate the FIFO behavior of a Queue by reversing the order of elements.
5. Maintaining separate input and output stacks helps organize incoming and outgoing elements efficiently.
6. Lazy transfer avoids unnecessary element movement by transferring elements only when the output stack is empty.
7. Amortized analysis helps explain why an operation that occasionally takes O(n) can still have O(1) amortized time complexity.
8. Each element is transferred from the input stack to the output stack at most once, resulting in efficient overall queue operations.
9. Choosing the right data structure and understanding its behavior can significantly improve algorithm efficiency.

## 📊 Day 13 Complexity Summary

| Problem | Optimal Time | Space |
|---|---|---|
| Valid Parentheses | O(n) | O(n) |
| Implement Queue using Stacks | Push: O(1), Pop/Peek: O(1) amortized | O(n) |

## 📂 Files

```text
Day-13/
├── README.md
├── valid-parentheses.js
└── implement-queue-using-stacks.js
```

Each JavaScript file contains brute-force and optimized approaches, complexity analysis, and test cases.

## 🎯 Daily Reflection

Today's biggest takeaway was understanding how Stacks can solve different types of problems and how one data structure can be used to implement another.

In Valid Parentheses, the Stack helped validate nested brackets by following the LIFO principle. In Implement Queue using Stacks, two Stacks helped reproduce FIFO behavior through element reversal and lazy transfer.

Both problems reinforced an important problem-solving lesson: understanding the behavior of data structures makes it easier to recognize patterns and design efficient solutions.

**Day 13 completed!**

One day at a time. Two problems at a time. Consistency over perfection.

---

**Progress:** 13 / 100 Days  
**Problems Solved:** 26 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving