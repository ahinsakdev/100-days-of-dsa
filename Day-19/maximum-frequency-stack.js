/**
 * Day 19 - Maximum Frequency Stack
 * LeetCode 895
 *
 * Brute Force:
 * push: O(1)
 * pop:  O(n)
 *
 * Optimized:
 * push: O(1)
 * pop:  O(1)
 */

// ============================================
// Approach 1: Brute Force
// ============================================

class FreqStackBrute {
  constructor() {
    this.stack = [];
    this.frequency = new Map();
  }

  push(value) {
    this.stack.push(value);

    this.frequency.set(value, (this.frequency.get(value) || 0) + 1);
  }

  pop() {
    if (this.stack.length === 0) {
      return null;
    }

    let maxFrequency = 0;

    for (const frequency of this.frequency.values()) {
      maxFrequency = Math.max(maxFrequency, frequency);
    }

    let selectedIndex = -1;
    let selectedValue = null;

    // Search backwards to respect recency on ties.
    for (let i = this.stack.length - 1; i >= 0; i--) {
      const value = this.stack[i];

      if (this.frequency.get(value) === maxFrequency) {
        selectedIndex = i;
        selectedValue = value;
        break;
      }
    }

    this.stack.splice(selectedIndex, 1);

    const updatedFrequency = this.frequency.get(selectedValue) - 1;

    if (updatedFrequency === 0) {
      this.frequency.delete(selectedValue);
    } else {
      this.frequency.set(selectedValue, updatedFrequency);
    }

    return selectedValue;
  }
}

// ============================================
// Approach 2: Optimized
// ============================================

class FreqStackOptimized {
  constructor() {
    this.frequency = new Map();
    this.frequencyGroups = new Map();
    this.maxFrequency = 0;
  }

  push(value) {
    const newFrequency = (this.frequency.get(value) || 0) + 1;

    this.frequency.set(value, newFrequency);

    this.maxFrequency = Math.max(this.maxFrequency, newFrequency);

    if (!this.frequencyGroups.has(newFrequency)) {
      this.frequencyGroups.set(newFrequency, []);
    }

    this.frequencyGroups.get(newFrequency).push(value);
  }

  pop() {
    if (this.maxFrequency === 0) {
      return null;
    }

    const group = this.frequencyGroups.get(this.maxFrequency);

    const value = group.pop();

    const updatedFrequency = this.frequency.get(value) - 1;

    if (updatedFrequency === 0) {
      this.frequency.delete(value);
    } else {
      this.frequency.set(value, updatedFrequency);
    }

    if (group.length === 0) {
      this.maxFrequency--;
    }

    return value;
  }
}

// ============================================
// Test Helper
// ============================================

function executeOperations(StackClass, operations) {
  const stack = new StackClass();
  const results = [];

  for (const [operation, value] of operations) {
    if (operation === "push") {
      stack.push(value);
      results.push(null);
    } else if (operation === "pop") {
      results.push(stack.pop());
    }
  }

  return results;
}

function arraysEqual(actual, expected) {
  return JSON.stringify(actual) === JSON.stringify(expected);
}

// ============================================
// Test Cases
// ============================================

const testCases = [
  {
    name: "LeetCode example",
    operations: [
      ["push", 5],
      ["push", 7],
      ["push", 5],
      ["push", 7],
      ["push", 4],
      ["push", 5],
      ["pop"],
      ["pop"],
      ["pop"],
      ["pop"],
    ],
    expected: [null, null, null, null, null, null, 5, 7, 5, 4],
  },
  {
    name: "Single element",
    operations: [["push", 10], ["pop"]],
    expected: [null, 10],
  },
  {
    name: "Same value repeated",
    operations: [
      ["push", 1],
      ["push", 1],
      ["push", 1],
      ["pop"],
      ["pop"],
      ["pop"],
    ],
    expected: [null, null, null, 1, 1, 1],
  },
  {
    name: "Equal frequency tie",
    operations: [["push", 1], ["push", 2], ["pop"], ["pop"]],
    expected: [null, null, 2, 1],
  },
  {
    name: "Negative values",
    operations: [["push", -1], ["push", -2], ["push", -1], ["pop"], ["pop"]],
    expected: [null, null, null, -1, -2],
  },
  {
    name: "Frequency changes after pop",
    operations: [
      ["push", 5],
      ["push", 7],
      ["push", 5],
      ["push", 7],
      ["push", 5],
      ["pop"],
      ["push", 7],
      ["pop"],
      ["pop"],
      ["pop"],
    ],
    expected: [null, null, null, null, null, 5, null, 7, 7, 5],
  },
  {
    name: "Multiple frequency ties",
    operations: [
      ["push", 1],
      ["push", 2],
      ["push", 3],
      ["push", 1],
      ["push", 2],
      ["push", 3],
      ["pop"],
      ["pop"],
      ["pop"],
    ],
    expected: [null, null, null, null, null, null, 3, 2, 1],
  },
  {
    name: "Zero value",
    operations: [["push", 0], ["push", 0], ["pop"], ["pop"]],
    expected: [null, null, 0, 0],
  },
  {
    name: "Alternating frequencies",
    operations: [
      ["push", 4],
      ["push", 4],
      ["push", 6],
      ["push", 6],
      ["push", 6],
      ["push", 4],
      ["pop"],
      ["pop"],
      ["pop"],
      ["pop"],
    ],
    expected: [null, null, null, null, null, null, 4, 6, 6, 4],
  },
  {
    name: "Large frequency",
    operations: [
      ["push", 9],
      ["push", 9],
      ["push", 9],
      ["push", 9],
      ["push", 9],
      ["pop"],
      ["pop"],
    ],
    expected: [null, null, null, null, null, 9, 9],
  },
];

// ============================================
// Test Runner
// ============================================

function runTests() {
  const results = [];

  for (const test of testCases) {
    const bruteResult = executeOperations(FreqStackBrute, test.operations);

    const optimizedResult = executeOperations(
      FreqStackOptimized,
      test.operations,
    );

    const brutePassed = arraysEqual(bruteResult, test.expected);

    const optimizedPassed = arraysEqual(optimizedResult, test.expected);

    results.push({
      Test: test.name,
      Expected: JSON.stringify(test.expected),
      Brute: brutePassed ? "PASS" : "FAIL",
      Optimized: optimizedPassed ? "PASS" : "FAIL",
      Status: brutePassed && optimizedPassed ? "PASS" : "FAIL",
    });

    if (!brutePassed || !optimizedPassed) {
      console.log(`\nFailure details: ${test.name}`);
      console.log("Expected:", JSON.stringify(test.expected));
      console.log("Brute:", JSON.stringify(bruteResult));
      console.log("Optimized:", JSON.stringify(optimizedResult));
    }
  }

  console.table(results);

  const passed = results.filter((result) => result.Status === "PASS").length;

  console.log(`Total: ${results.length}`);
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${results.length - passed}`);
}

runTests();
