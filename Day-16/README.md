# Day 16 — 100 Days of DSA 🚀

**Date:** December 16, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on strengthening stack-based problem solving through nested string decoding and collision simulation. Both problems demonstrated how stacks can efficiently manage nested structures, preserve previous states, and resolve interactions between elements.

## 📌 Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Decode String](https://leetcode.com/problems/decode-string/) | Medium | String, Stack |
| 2 | [Asteroid Collision](https://leetcode.com/problems/asteroid-collision/) | Medium | Array, Stack, Simulation |

---

## 1. Decode String

**Problem:** Given an encoded string, decode it using the repetition pattern `k[encoded_string]`, where the encoded string inside the brackets is repeated exactly `k` times. The encoding may contain nested patterns.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Repeatedly decode innermost brackets | O(n × m) worst case | O(m) |
| Optimized | Two Stacks + String Construction | O(n + m) | O(n + m) |

**Key Concepts:**
- Identifying and processing nested bracket structures.
- Finding matching opening and closing brackets.
- Handling multi-digit repetition counts.
- Using separate stacks to preserve previous decoding states.
- Building decoded strings using repetition and concatenation.

**Optimal Approach:**

Use two stacks: one to store repetition counts and another to store previously constructed strings.

When encountering an opening bracket, push the current count and string onto their respective stacks, then reset the current state. When encountering a closing bracket, pop the previous state and append the current decoded string the required number of times.

This allows nested expressions to be decoded efficiently without repeatedly scanning the entire string.

---

## 2. Asteroid Collision

**Problem:** Given an array of asteroids moving in a straight line, determine their final state after all collisions. Positive values represent movement to the right, negative values represent movement to the left, and absolute values represent asteroid sizes.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Repeatedly resolve adjacent collisions | O(n²) | O(n) |
| Optimized | Stack + Collision Simulation | O(n) | O(n) |

**Key Concepts:**
- Identifying collision conditions based on movement direction.
- Using a Stack to maintain surviving asteroids.
- Comparing asteroid sizes using absolute values.
- Handling multiple consecutive collisions.
- Understanding amortized O(n) time complexity.

**Optimal Approach:**

Traverse the asteroid array and maintain a stack of surviving asteroids.

A collision is possible only when the current asteroid moves left and the asteroid at the top of the stack moves right.

Compare their absolute sizes:
- If the stack's top asteroid is smaller, remove it and continue checking for another collision.
- If both are equal, remove both asteroids.
- If the stack's top asteroid is larger, the current asteroid is destroyed.

Push the current asteroid only if it survives all possible collisions.

Each asteroid is pushed and popped at most once, making the overall solution O(n).

---

## 💡 Key Learnings

1. Stacks are useful for processing nested structures and maintaining previous states.
2. Two separate stacks can manage multiple pieces of information during nested string decoding.
3. Multi-digit repetition counts require building the number digit by digit.
4. Collision problems can be efficiently simulated by maintaining surviving elements in a stack.
5. A `while` loop is necessary when one collision can expose another possible collision.
6. Although the optimized collision solution uses a nested loop, each asteroid is pushed and popped at most once, resulting in amortized O(n) time complexity.

## 📊 Day 16 Complexity Summary

| Problem | Brute Force | Optimized |
|---|---|---|
| Decode String | O(n × m) | O(n + m) |
| Asteroid Collision | O(n²) | O(n) |

## 📂 Files

```text
Day-16/
├── README.md
├── decode-string.js
└── asteroid-collision.js
```

Each JavaScript file contains:
- Multiple approaches with clear explanations.
- Time and auxiliary-space complexity analysis.
- Test cases covering standard, nested, and edge scenarios.
- A test runner comparing each approach against expected outputs.
- A concise test summary showing passed and failed cases.

## 🎯 Daily Reflection

Today's problems reinforced two important problem-solving ideas:

- Use multiple stacks to manage nested structures and preserve previous states.
- Use a stack to efficiently simulate interactions and eliminate elements that cannot survive.

The biggest takeaway was understanding how stack operations can simplify problems that initially appear to require repeated processing.

**Day 16 completed!**

Two problems a day. Consistency over perfection. 🚀

**Progress:** 16 / 100 Days  
**Problems Solved:** 32 / 200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving