# Day 04 — Intervals & Prefix/Suffix Products 🚀

Today I solved two array problems that introduced important problem-solving techniques: Interval Sorting and Prefix/Suffix Products.

## 📌 Problems

| # | Problem | Difficulty | LeetCode |
|---|---|---|---|
| 1 | Meeting Rooms | Easy | [LeetCode 252](https://leetcode.com/problems/meeting-rooms/) |
| 2 | Product of Array Except Self | Medium | [LeetCode 238](https://leetcode.com/problems/product-of-array-except-self/) |

---

## 1. Meeting Rooms

**Problem:** Determine whether a person can attend all meetings without any overlapping time intervals.

### Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force — Compare Every Pair | O(n²) | O(1) |
| Sorting + Linear Scan | O(n log n) | O(n) |

### Key Learnings

- Explored all possible meeting pairs using nested loops.
- Learned how to identify overlapping intervals using start and end times.
- Understood why sorting meetings by their starting times simplifies the problem.
- Used adjacent interval comparisons to detect scheduling conflicts.
- Learned that meetings touching at endpoints do not overlap.
- Reduced the time complexity from O(n²) to O(n log n).

**Key Pattern:** Sorting + Intervals

---

## 2. Product of Array Except Self

**Problem:** Return an array where each element is the product of all other elements in the original array, without using division.

### Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force — Nested Loops | O(n²) | O(1) |
| Prefix + Suffix Arrays | O(n) | O(n) |
| Optimized Prefix + Suffix | O(n) | O(1) |

### Key Learnings

- Calculated products by excluding the current index using brute force.
- Learned how prefix products represent all elements to the left.
- Understood how suffix products represent all elements to the right.
- Combined prefix and suffix products to calculate the result.
- Optimized auxiliary space by reusing the output array.
- Used a running suffix product to complete the solution in a second traversal.
- Learned how the approach handles zeroes and negative numbers without division.

**Key Pattern:** Prefix Product + Suffix Product

---

## 📊 Complexity Comparison

### Meeting Rooms

| Approach | Time | Space |
|---|---|---|
| Brute Force | O(n²) | O(1) |
| Sorting + Linear Scan | O(n log n) | O(n) |

### Product of Array Except Self

| Approach | Time | Space |
|---|---|---|
| Brute Force | O(n²) | O(1) |
| Prefix + Suffix Arrays | O(n) | O(n) |
| Optimized Prefix + Suffix | O(n) | O(1) |

*For Product of Array Except Self, auxiliary space excludes the output array. For Meeting Rooms, O(n) includes the copied array used for sorting.*

---

## 💡 Key Takeaways

1. Sorting can simplify interval-related problems by arranging elements in chronological order.
2. Comparing adjacent intervals is sufficient to identify overlapping meetings after sorting.
3. Prefix and suffix techniques help avoid repeated calculations.
4. Reusing the output array can reduce auxiliary space from O(n) to O(1).
5. Avoiding division allows the Product of Array Except Self solution to handle zeroes naturally.
6. Understanding the relationship between elements on the left and right is essential for mastering prefix/suffix patterns.

## 📁 Files

```text
Day-04/
│
├── README.md
├── meeting-rooms.js
└── product-of-array-except-self.js
```

## 🎯 Today's Focus

- Arrays
- Sorting
- Intervals
- Brute Force Optimization
- Prefix Products
- Suffix Products
- Auxiliary Space Optimization
- Time and Space Complexity

**Day 04/100 — Two more problems, two more steps forward!** 🚀