
# Day 32 — 100 Days of DSA 🚀

**Date:** January 2, 2027  
**Language:** JavaScript  
**Platform:** LeetCode

Today, I practiced custom sorting, comparator logic, string manipulation, and encoding/decoding techniques. Both problems helped strengthen my understanding of how to approach ordering and data representation problems.

## Problems Solved

| # | Problem | Difficulty | Topics |
|---|---|---|---|
| 1 | [Largest Number](https://leetcode.com/problems/largest-number/) | Medium | Sorting, Greedy, Custom Comparator |
| 2 | [Encode and Decode Strings](https://leetcode.com/problems/encode-and-decode-strings/) | Medium | Strings, Design, Encoding |

---

## 1. Largest Number

**Problem Statement:**

Given a list of non-negative integers, arrange them so that they form the largest possible number and return it as a string.

### Approaches Explored

| Approach | Technique | Time Complexity | Space Complexity |
|---|---|---|---|
| Brute Force | Repeatedly select the best next element | O(n² × k) | O(n × k) |
| Optimized | Custom sorting comparator | O(n log n × k) | O(n × k) |

### Key Concepts

- String conversion
- Custom sorting
- Comparator logic
- Greedy approach
- String concatenation

### Optimal Approach

Convert every number into a string and sort the array using a custom comparator.

For two strings `a` and `b`, compare:

- `a + b`
- `b + a`

If `b + a` is greater, place `b` before `a`.

After sorting, join all elements into a single string. If the first character is `0`, return `"0"` to handle inputs containing only zeros.

### Key Takeaway

Normal numeric sorting does not always produce the largest concatenated number. Comparing concatenated strings helps determine the correct order.

---

## 2. Encode and Decode Strings

**Problem Statement:**

Design an algorithm to encode a list of strings into a single string and decode it back into the original list.

### Approaches Explored

| Approach | Technique | Time Complexity | Space Complexity |
|---|---|---|---|
| Brute Force | JSON.stringify() and JSON.parse() | O(S) | O(S) |
| Optimized | Length-prefix encoding | O(S) | O(S) |

### Key Concepts

- String manipulation
- Serialization and deserialization
- Length-prefix encoding
- String slicing
- Delimiter handling

### Optimal Approach

Use length-prefix encoding to preserve the boundaries of individual strings.

For every string:

1. Calculate its length.
2. Append the length followed by a delimiter (`#`).
3. Append the original string.

Example:

```text
Input: ["hello", "world"]

Encoded: "5#hello5#world"
```

During decoding:

1. Read the length until the delimiter.
2. Convert the length into a number.
3. Extract exactly that many characters.
4. Continue until the encoded string is fully processed.

This approach handles empty strings and strings containing delimiters without ambiguity.

### Key Takeaway

Length-prefix encoding provides a reliable way to preserve string boundaries without relying on a delimiter that might already exist in the original data.

---

## Key Learnings

- Learned how custom comparators can solve problems where normal numeric sorting fails.
- Understood how greedy ordering works through concatenated string comparisons.
- Practiced serialization and deserialization using JSON.
- Learned how length-prefix encoding avoids delimiter conflicts.
- Improved understanding of string indexing and extraction.

## Complexity Summary

| Problem | Approach | Time Complexity | Space Complexity |
|---|---|---|---|
| Largest Number | Brute Force | O(n² × k) | O(n × k) |
| Largest Number | Optimized | O(n log n × k) | O(n × k) |
| Encode and Decode Strings | JSON | O(S) | O(S) |
| Encode and Decode Strings | Length Prefix | O(S) | O(S) |

**n:** Number of elements  
**k:** Maximum number of digits per number  
**S:** Total number of characters across all strings

## File Structure

```text
Day-32/
├── README.md
├── largest-number.js
└── encode-and-decode-strings.js
```

## Test Results

| Problem | Approach | Passed |
|---|---|---:|
| Largest Number | Brute Force | 10/10 |
| Largest Number | Optimized | 10/10 |
| Encode and Decode Strings | JSON | 10/10 |
| Encode and Decode Strings | Length Prefix | 10/10 |
| **Total** | | **40/40** |

All test cases passed successfully.

## Daily Reflection

Today, I strengthened my understanding of custom sorting and string encoding.

The biggest takeaway was learning that the right comparison strategy matters more than simply sorting values numerically. I also understood why reliable encoding requires preserving the boundaries of the original data.

Consistency and understanding remain the focus.

---

**Progress:** Day 32 / 100  
**Problems Solved:** 64 / 200  
**Completion:** 32%

#100DaysOfDSA #JavaScript #DSA #LeetCode #ProblemSolving #CodingJourney
