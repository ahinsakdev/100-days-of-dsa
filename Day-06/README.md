
# Day 06 — Greedy Algorithms & Array Rotation

Today focused on two important problem-solving techniques: Greedy Algorithms and In-place Array Manipulation.

## Problems Solved

| # | Problem | Difficulty | LeetCode |
|---|---|---|---|
| 1 | Gas Station | Medium | [LeetCode 134](https://leetcode.com/problems/gas-station/) |
| 2 | Rotate Array | Medium | [LeetCode 189](https://leetcode.com/problems/rotate-array/) |

---

## 1. Gas Station

**Problem:** Given two integer arrays `gas` and `cost`, representing the amount of gas available and the cost of travelling to the next station, determine the starting gas station index from which we can travel around the circuit once in the clockwise direction. Return `-1` if no valid starting station exists.

### Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force | O(n²) | O(1) |
| Greedy | O(n) | O(1) |

### Approach 1: Brute Force

- Try every station as a potential starting point.
- Simulate travelling through all stations.
- Track the available fuel after each journey.
- Reject a starting point if fuel becomes negative.

**Key idea:** Simulate every possible starting position.

### Approach 2: Greedy (Optimal)

- Calculate the net fuel at each station: `gas[i] - cost[i]`.
- Maintain `totalGas` to check whether a solution is possible.
- Maintain `currentGas` to track fuel from the current candidate.
- If `currentGas` becomes negative, discard the current candidate and start from the next station.

**Key observation:**

If total available gas is less than total travel cost, completing the circuit is impossible.

If a candidate start fails at station `i`, none of the stations between that candidate and `i` can be a valid starting point.

**Key concepts:**
- Greedy algorithm
- Circular traversal
- Running sum
- Candidate elimination
- Total sum feasibility condition

---

## 2. Rotate Array

**Problem:** Given an integer array `nums`, rotate the array to the right by `k` steps, where `k` is non-negative. Modify the array in-place.

### Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force | O(n × k) | O(1) |
| Extra Array | O(n) | O(n) |
| Reversal Algorithm | O(n) | O(1) |
| Cyclic Replacement | O(n) | O(1) |

### Approach 1: Brute Force

- Rotate the array one step at a time.
- Store the last element.
- Shift the remaining elements one position to the right.
- Place the stored element at the beginning.
- Repeat `k` times.

**Key idea:** Simulate each individual rotation.

### Approach 2: Extra Array

- Create an auxiliary array.
- Calculate each element's destination index using:

  `newIndex = (i + k) % n`

- Place each element at its destination.
- Copy the result back into the original array.

**Key idea:** Direct index mapping using modular arithmetic.

### Approach 3: Reversal Algorithm (Optimal)

Three reversal operations:

1. Reverse the entire array.
2. Reverse the first `k` elements.
3. Reverse the remaining `n - k` elements.

**Key idea:** Transform `A + B` into `B + A` using three reversals.

**Why it is optimal:**
- O(n) time complexity.
- O(1) auxiliary space.
- Modifies the original array in-place.

### Approach 4: Cyclic Replacement

- Move each element directly to its destination.
- Use temporary storage to avoid overwriting an element before moving it.
- Continue until every element has been moved.

**Key concepts:**
- Circular index mapping
- Modular arithmetic
- GCD and independent cycles
- In-place array manipulation

---

## Complexity Comparison

| Problem | Best Approach | Time | Space |
|---|---|---|---|
| Gas Station | Greedy | O(n) | O(1) |
| Rotate Array | Reversal Algorithm | O(n) | O(1) |

---

## Key Learnings

- A greedy algorithm can eliminate multiple invalid candidates without testing each one individually.
- The total sum can establish whether a circular journey is possible.
- Modular arithmetic simplifies circular array indexing.
- Reversing an entire array and then reversing two sections produces an in-place rotation.
- Cyclic replacement uses GCD-based cycles to move elements efficiently.
- Always normalize the number of rotations using `k % n`.

---

## Today's Focus

- Greedy Algorithms
- Circular Array Problems
- Running Sum
- Candidate Elimination
- Modular Arithmetic
- Array Reversal
- In-place Array Manipulation
- Cyclic Replacement
- GCD-based Cycles

---

## File Structure

```text
Day-06/
├── README.md
├── gas-station.js
└── rotate-array.js
```

Each JavaScript solution contains multiple approaches, implementation comments, complexity analysis, and test cases.

---

**Progress: Day 06/100 — Completed**

Two problems a day. Consistency over perfection.
