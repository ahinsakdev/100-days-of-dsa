# Day-29 — Sliding Window & String Parsing

Today I solved two problems focused on string manipulation, sliding window, and careful input parsing using JavaScript.

## Problems Solved

| # | Problem | Difficulty | LeetCode |
|---|---|---|---|
| 1 | Longest Substring Without Repeating Characters | Medium | [Link](https://leetcode.com/problems/longest-substring-without-repeating-characters/) |
| 2 | String to Integer (atoi) | Medium | [Link](https://leetcode.com/problems/string-to-integer-atoi/) |

---

## 1. Longest Substring Without Repeating Characters

### Problem Statement

Given a string `s`, find the length of the longest substring without repeating characters.

### Approaches

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Nested loops + Set | O(n²) | O(min(n, k)) |
| Optimized | Sliding Window + Map | O(n) | O(min(n, k)) |

### Key Concepts

- Substrings
- Hash Set
- Hash Map
- Sliding Window
- Two Pointers

### Optimized Approach

Maintain a sliding window using two pointers: `left` and `right`.

A Map stores the most recent index of each character. When a repeated character appears inside the current window, move `left` directly to the position after its previous occurrence.

Update the maximum window length at every step.

**Key Takeaway:** Sliding Window avoids repeatedly checking overlapping substrings and reduces the time complexity from O(n²) to O(n).

---

## 2. String to Integer (atoi)

### Problem Statement

Implement `myAtoi(s)` to convert a string into a 32-bit signed integer following the atoi parsing rules.

The function must handle leading whitespace, optional signs, consecutive digits, invalid characters, and integer overflow.

### Approaches

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Extract digits + BigInt + Clamping | O(n) | O(n) |
| Optimized | Single-pass parsing | O(n) | O(1) |

### Key Concepts

- String Traversal
- Character Validation
- ASCII Digit Range
- Sign Handling
- BigInt
- Integer Overflow
- Boundary Conditions

### Optimized Approach

Traverse the string once:

1. Skip leading whitespace.
2. Identify the optional sign.
3. Read consecutive digits.
4. Check overflow before multiplying and adding each digit.
5. Stop at the first non-digit character.
6. Return the signed result, clamped to the 32-bit integer range.

**Key Takeaway:** Checking overflow before updating the number prevents invalid values and avoids needing an intermediate digit string or BigInt.

---

## Key Learnings

- Understood how Sliding Window maintains a valid substring efficiently.
- Used a Map to track the latest occurrence of characters.
- Learned why the left pointer must never move backwards.
- Practiced parsing strings according to strict rules.
- Used BigInt to handle large numeric values in the brute-force approach.
- Learned to prevent integer overflow before performing arithmetic.
- Improved handling of edge cases and boundary conditions.

## Complexity Summary

| Problem | Approach | Time Complexity | Space Complexity |
|---|---|---|---|
| Longest Substring Without Repeating Characters | Brute Force | O(n²) | O(min(n, k)) |
| Longest Substring Without Repeating Characters | Optimized | O(n) | O(min(n, k)) |
| String to Integer (atoi) | Brute Force | O(n) | O(n) |
| String to Integer (atoi) | Optimized | O(n) | O(1) |

`n` = length of the input string.  
`k` = size of the character set.

## File Structure

```text
Day-29/
├── README.md
├── longest-substring-without-repeating-characters.js
└── string-to-integer-atoi.js
```

## Test Results

| Problem | Brute Force | Optimized | Total |
|---|---:|---:|---:|
| Longest Substring Without Repeating Characters | 10/10 | 10/10 | 10/10 |
| String to Integer (atoi) | 20/20 | 20/20 | 20/20 |
| **Total** | **30/30** | **30/30** | **30/30** |

All test cases passed successfully.

## Daily Reflection

Day-29 helped me understand how to optimize string-related problems using Sliding Window and efficient parsing techniques.

The most important lesson was learning to move the window intelligently and handle integer overflow before it happens.

Continuing to improve through consistent practice.

---

**Progress:** 29/100 Days Completed  
**Problems Solved:** 58/200

#100DaysOfDSA #JavaScript #DSA #ProblemSolving #LeetCode #CodingJourney