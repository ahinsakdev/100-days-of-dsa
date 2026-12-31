# Day 30 — 100 Days of DSA

**Date:** December 31, 2026  
**Language:** JavaScript  
**Platform:** LeetCode

Today I solved two string-related problems, focusing on palindrome detection, two pointers, sliding windows, and character frequency counting.

## Problems Solved

| # | Problem | Difficulty |
|---|---|---|
| 1 | [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) | Medium |
| 2 | [Find All Anagrams in a String](https://leetcode.com/problems/find-all-anagrams-in-a-string/) | Medium |

---

## 1. Longest Palindromic Substring

**Problem:** Given a string `s`, return the longest substring that is a palindrome.

### Approaches

| Approach | Technique | Time | Auxiliary Space |
|---|---|---|---|
| Brute Force | Generate substrings + Two Pointers | O(n³) | O(n) |
| Optimized | Expand Around Center | O(n²) | O(1) |

### Key Concepts

- Substrings
- Palindromes
- Two Pointers
- Odd-length and even-length centers
- Expand Around Center

### Optimized Approach: Expand Around Center

Every palindrome has a center. A palindrome can have either:
- One center character (odd length).
- Two center characters (even length).

For every index, expand around both types of centers while the characters match. Keep track of the longest palindrome found.

**Key takeaway:** Instead of generating every possible substring, expanding around possible centers reduces the time complexity from O(n³) to O(n²).

---

## 2. Find All Anagrams in a String

**Problem:** Given two strings `s` and `p`, return the starting indices of all anagrams of `p` in `s`.

### Approaches

| Approach | Technique | Time | Auxiliary Space |
|---|---|---|---|
| Brute Force | Fixed-size Substrings + Sorting | O(n × m log m) | O(m) |
| Optimized | Fixed-size Sliding Window + Frequency Arrays | O(n) | O(1) |

### Key Concepts

- Anagrams
- Character Frequency
- Sorting
- Fixed-size Sliding Window
- Frequency Arrays

### Optimized Approach: Sliding Window

Anagrams must have the same character frequencies and equal lengths.

Instead of sorting every substring, maintain two frequency arrays of size 26:
- One for the pattern.
- One for the current window.

As the window moves:
1. Remove the character leaving the window.
2. Add the character entering the window.
3. Compare the frequency arrays.
4. Record the starting index when the frequencies match.

**Key takeaway:** A fixed-size sliding window combined with frequency counting avoids repeatedly sorting substrings and achieves linear time complexity for lowercase English letters.

---

## Key Learnings

- Learned how to identify odd-length and even-length palindrome centers.
- Practiced expanding around a center using two pointers.
- Understood fixed-size sliding window movement.
- Used frequency arrays to compare anagrams efficiently.
- Practiced identifying incorrect expected outputs during debugging.
- Compared brute-force and optimized solutions.

## Complexity Summary

| Problem | Approach | Time | Auxiliary Space |
|---|---|---|---|
| Longest Palindromic Substring | Brute Force | O(n³) | O(n) |
| Longest Palindromic Substring | Expand Around Center | O(n²) | O(1) |
| Find All Anagrams | Brute Force | O(n × m log m) | O(m) |
| Find All Anagrams | Sliding Window | O(n) | O(1) |

*For the anagram problem, O(1) auxiliary space assumes a fixed alphabet of 26 lowercase English letters.*

## File Structure

```text
Day-30/
├── README.md
├── longest-palindromic-substring.js
└── find-all-anagrams-in-a-string.js
```

## Test Results

| Problem | Brute Force | Optimized |
|---|---:|---:|
| Longest Palindromic Substring | 10/10 | 10/10 |
| Find All Anagrams in a String | 10/10 | 10/10 |
| **Total** | **20/20** | **20/20** |

**Overall: 40/40 test executions passed.**

## Daily Reflection

Day 30 strengthened my understanding of string algorithms and two important problem-solving patterns: Expand Around Center and Sliding Window.

I also learned an important debugging lesson: verify expected outputs independently before changing a working implementation.

Consistency is helping me recognize patterns and make better decisions when approaching unfamiliar problems.

---

**Progress:** 30/100 Days Completed  
**Problems Solved:** 60/200

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving #CodingJourney