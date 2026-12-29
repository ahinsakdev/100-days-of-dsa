# Day 28 — Longest Palindrome & Longest Common Prefix

**Date:** December 29, 2026  
**Language:** JavaScript  
**Platform:** LeetCode  
**Difficulty:** Easy

## Problems Solved

| # | Problem | Difficulty | LeetCode |
|---|---|---|---|
| 1 | Longest Palindrome | Easy | [409](https://leetcode.com/problems/longest-palindrome/) |
| 2 | Longest Common Prefix | Easy | [14](https://leetcode.com/problems/longest-common-prefix/) |

---

## 1. Longest Palindrome

**Problem Statement:**

Given a string `s`, return the length of the longest palindrome that can be built using the characters from `s`.

A palindrome reads the same forward and backward.

### Approaches

| Approach | Technique | Time Complexity | Auxiliary Space |
|---|---|---|---|
| Brute Force | Frequency Counting | O(n) | O(k) |
| Optimized | Set / Parity Tracking | O(n) | O(k) |

### Key Concepts

- Character frequency counting
- Hash maps and Sets
- Odd and even frequency
- Greedy construction
- Palindrome properties

### Brute Force — Frequency Counting

1. Count the frequency of every character using an object.
2. Add the largest even portion of each character's frequency.
3. Track whether at least one character has an odd frequency.
4. If an odd frequency exists, add one character to the center.

### Optimized — Set / Parity Tracking

1. Use a Set to track characters with odd frequencies.
2. If a character already exists in the Set, remove it.
3. Otherwise, add it.
4. Calculate the palindrome length by excluding unmatched characters and adding one center character when necessary.

**Key Takeaway:**

A character can contribute to a palindrome in pairs, while at most one unpaired character can occupy the center. Set-based parity tracking makes this logic straightforward.

---

## 2. Longest Common Prefix

**Problem Statement:**

Given an array of strings, find the longest common prefix shared by all strings.

Return an empty string if there is no common prefix.

### Approaches

| Approach | Technique | Time Complexity | Auxiliary Space |
|---|---|---|---|
| Brute Force | Horizontal Scanning | O(S) | O(1) |
| Optimized | Vertical Scanning | O(S) | O(1) |

### Key Concepts

- String manipulation
- Prefix comparison
- Horizontal scanning
- Vertical scanning
- Early termination
- String slicing

### Brute Force — Horizontal Scanning

1. Start with the first string as the initial prefix.
2. Compare the current prefix with each subsequent string.
3. If a string does not start with the current prefix, remove its last character.
4. Continue until a matching prefix is found or the prefix becomes empty.

### Optimized — Vertical Scanning

1. Use the first string as the reference.
2. Compare characters at the same index across all strings.
3. If a mismatch occurs or a string ends, return the prefix before that index.
4. If all characters match, return the first string.

**Key Takeaway:**

Vertical scanning compares characters position by position and stops immediately at the first mismatch, avoiding unnecessary comparisons.

---

## Key Learnings

- Understood how character frequencies determine the maximum palindrome length.
- Practiced using Sets to track odd and even character frequencies.
- Learned how to solve common-prefix problems using horizontal and vertical scanning.
- Improved understanding of early termination in string algorithms.
- Practiced analyzing time and auxiliary space complexity.
- Compared different approaches to the same problem.

---

## Complexity Summary

| Problem | Brute Force | Optimized |
|---|---|---|
| Longest Palindrome | O(n) time, O(k) space | O(n) time, O(k) space |
| Longest Common Prefix | O(S) time, O(1) space | O(S) time, O(1) space |

**Variables:**
- `n` = length of the input string.
- `k` = number of distinct characters.
- `S` = total number of characters across all input strings.

---

## File Structure

```text
Day-28/
├── README.md
├── longest-palindrome.js
└── longest-common-prefix.js
```

---

## Test Results

Both problems were tested using 10 test cases per problem.

| Problem | Brute Force | Optimized | Total |
|---|---:|---:|---:|
| Longest Palindrome | 10/10 | 10/10 | 20/20 |
| Longest Common Prefix | 10/10 | 10/10 | 20/20 |
| **Total** | **20/20** | **20/20** | **40/40** |

**Result: All 40 checks passed successfully.**

---

## Daily Reflection

Day 28 focused on strengthening string manipulation and understanding how different approaches can solve the same problem.

The most important takeaway was learning to recognize character-frequency patterns and use early termination to make string comparisons more efficient.

Continuing to build problem-solving skills through consistent practice.

---

## Progress

- **Days Completed:** 28/100
- **Problems Solved:** 56/200
- **Completion:** 28%

**Two problems a day. Consistency over perfection.**

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving