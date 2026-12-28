# Day 27 — 100 Days of DSA 🚀

**Date:** December 28, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today focused on string manipulation, two-pointer techniques, sorting, and hash map frequency counting. Both problems explored brute-force and optimized approaches, highlighting the importance of improving time and space complexity.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) | Easy | String, Two Pointers |
| 2 | [Valid Anagram](https://leetcode.com/problems/valid-anagram/) | Easy | String, Hash Map, Sorting |

---

## 1. Valid Palindrome

**Problem:** Given a string, determine whether it is a palindrome after converting uppercase letters to lowercase and removing all non-alphanumeric characters.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Normalize, reverse and compare | O(n) | O(n) |
| Optimized | Two Pointers | O(n) | O(1) |

### Key Concepts

- String normalization using `toLowerCase()`.
- Removing non-alphanumeric characters using regular expressions.
- Reversing strings.
- Two-pointer traversal.
- Skipping invalid characters while comparing.

### Optimal Approach

The optimized solution uses two pointers, one starting at the beginning and the other at the end of the string.

Both pointers move toward the center. Non-alphanumeric characters are skipped, and valid characters are compared without creating additional strings.

If any pair of characters differs, the string is not a palindrome. Otherwise, it is a palindrome.

**Key takeaway:** Two pointers can solve palindrome problems efficiently without creating additional strings, reducing auxiliary space to O(1).

---

## 2. Valid Anagram

**Problem:** Given two strings `s` and `t`, determine whether `t` is an anagram of `s`. An anagram contains exactly the same characters with the same frequencies.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Sort both strings and compare | O(n log n) | O(n) |
| Optimized | Hash Map / Frequency Counting | O(n) | O(k) |

### Key Concepts

- String sorting.
- Character frequency counting.
- Hash Maps using JavaScript `Map`.
- Frequency increment and decrement.
- Early termination when a character is missing.
- Comparing character distributions.

### Optimal Approach

The optimized solution uses a Hash Map to track the frequency of every character in the first string.

It then traverses the second string, decreasing the corresponding character frequencies.

If a character does not exist in the map, the strings cannot be anagrams. Once all characters are processed, an empty map confirms that both strings contain identical character frequencies.

**Key takeaway:** Frequency counting with a Hash Map avoids sorting and reduces the time complexity from O(n log n) to O(n).

---

## Key Learnings

- Practiced two-pointer techniques for efficient string traversal.
- Learned how to normalize strings before comparison.
- Understood the time and space trade-offs between brute-force and optimized solutions.
- Used sorting to compare character arrangements.
- Applied Hash Maps for efficient frequency counting.
- Improved problem-solving through multiple approaches.

## Complexity Summary

| Problem | Approach | Time Complexity | Space Complexity |
|---|---|---|---|
| Valid Palindrome | Brute Force | O(n) | O(n) |
| Valid Palindrome | Optimized | O(n) | O(1) |
| Valid Anagram | Brute Force | O(n log n) | O(n) |
| Valid Anagram | Optimized | O(n) | O(k) |

*Here, n represents the string length and k represents the number of distinct characters.*

## File Structure

```text
Day-27/
├── README.md
├── valid-palindrome.js
└── valid-anagram.js
```

Each JavaScript file contains:
- Brute-force implementation.
- Optimized implementation.
- Time and auxiliary-space complexity.
- 10 test cases per approach.
- Test runner with `console.table()`.

## Test Results

| Problem | Brute Force | Optimized | Total |
|---|---:|---:|---:|
| Valid Palindrome | 10/10 | 10/10 | 20/20 |
| Valid Anagram | 10/10 | 10/10 | 20/20 |
| **Total** | **20/20** | **20/20** | **40/40** |

**40/40 checks passed. No failures.**

## Daily Reflection

Day 27 strengthened my understanding of string manipulation and efficient character processing.

The most important takeaway was learning when to use two pointers and when to use frequency counting instead of relying on additional string operations or sorting.

Consistency and understanding the optimal approach remain the priorities.

---

**Progress:** 27/100 Days Completed  
**Problems Solved:** 54/200  
**Completion:** 27%

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving