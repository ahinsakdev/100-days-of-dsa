# Day 31 — 100 Days of DSA 🚀

**Date:** January 1, 2027  
**Language:** JavaScript  
**Platform:** LeetCode

Another day of strengthening problem-solving skills with JavaScript. Today, I practiced anagram grouping, character frequency counting, and variable-size sliding window using brute-force and optimized approaches.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Group Anagrams](https://leetcode.com/problems/group-anagrams/) | Medium | Hash Map, Strings, Sorting |
| 2 | [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) | Medium | Sliding Window, Two Pointers, Frequency Counting |

---

## 1. Group Anagrams

**Problem:** Given an array of strings, group the anagrams together. The order of the output does not matter.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Pairwise Comparison + Frequency Counting | O(n² × k) | O(n × k) |
| Optimized | Hash Map + Sorting | O(n × k log k) | O(n × k) |

### Key Concepts

- String Manipulation
- Character Frequency Counting
- Anagram Detection
- Hash Map
- Sorting
- Grouping by Common Keys

### Optimal Approach

Used a Hash Map to group strings based on their sorted character sequences.

For each string, sorted its characters alphabetically and used the resulting string as a key.

Strings with the same sorted key belong to the same anagram group. Added each original string to its corresponding group and returned all Map values.

**Key takeaway:** Sorting characters creates a common key for anagrams. A Hash Map makes grouping efficient without repeatedly comparing every pair of strings.

---

## 2. Longest Repeating Character Replacement

**Problem:** Given an uppercase string and an integer `k`, find the length of the longest substring that can be made of the same character by replacing at most `k` characters.

### Approaches Explored

| Approach | Technique | Time | Space |
|---|---|---|---|
| Brute Force | Substring Generation + Frequency Counting | O(n²) | O(1) |
| Optimized | Variable-Size Sliding Window | O(n) | O(1) |

### Key Concepts

- Sliding Window
- Two Pointers
- Character Frequency Array
- Maximum Frequency Tracking
- Window Validity
- String Manipulation

### Optimal Approach

Used a variable-size Sliding Window with two pointers:

- **Left:** Maintains the starting position of the current window.
- **Right:** Expands the window by including new characters.

Maintained a frequency array to track character occurrences and a `maxFrequency` variable to track the highest frequency encountered.

Calculated the number of replacements required using:

`windowLength - maxFrequency`

If the required replacements exceeded `k`, moved the left pointer forward and decreased the frequency of the character leaving the window.

Updated the maximum valid window length throughout the traversal.

**Key takeaway:** A variable-size Sliding Window combined with frequency counting reduces the need to generate every substring and achieves linear time complexity.

---

## Key Learnings

- Practiced grouping anagrams using Hash Maps and sorted string keys.
- Improved understanding of character frequency counting.
- Learned how to identify anagrams efficiently.
- Applied variable-size Sliding Window to substring problems.
- Practiced maintaining character frequencies while expanding and shrinking a window.
- Understood how maximum frequency helps determine the replacements required.
- Compared brute-force and optimized solutions based on time and space complexity.
- Improved test-case validation by checking expected outputs mathematically.

## Complexity Summary

| Problem | Optimal Time | Auxiliary Space |
|---|---|---|
| Group Anagrams | O(n × k log k) | O(n × k) |
| Longest Repeating Character Replacement | O(n) | O(1) |

## File Structure

```text
Day-31/
├── README.md
├── group-anagrams.js
└── longest-repeating-character-replacement.js
```

Each JavaScript file includes:
- Brute-force and optimized implementations.
- Time and space complexity.
- Multiple test cases covering edge cases.
- Test runner comparing both approaches.

## Test Results

| Problem | Brute | Optimized | Total |
|---|---:|---:|---:|
| Group Anagrams | 10/10 | 10/10 | 20/20 |
| Longest Repeating Character Replacement | 10/10 | 10/10 | 20/20 |
| **Total** | **20/20** | **20/20** | **40/40** |

**40/40 checks passed. No failures.**

## Daily Reflection

Day 31 strengthened my understanding of Hash Maps, character frequency counting, and Sliding Window techniques.

I learned how sorted character sequences can help group anagrams efficiently and how maintaining character frequencies inside a sliding window helps solve substring problems in linear time.

The focus was on understanding how to identify useful patterns, maintain the right data structures, and improve efficiency through optimized approaches.

---

**Progress:** 31/100 Days Completed  
**Problems Solved:** 62/200  
**Completion:** 31%

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving