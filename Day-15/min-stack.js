/**
 * Problem: Min Stack
 * LeetCode: 155
 *
 * Design a stack that supports push, pop, top, and getMin
 * operations in O(1) time.
 */

// --------------------------------------------------
// Approach 1: Brute Force — Single Stack
// --------------------------------------------------

// push: O(1)
// pop: O(1)
// top: O(1)
// getMin: O(n)
// Auxiliary Space: O(1), excluding the main stack

class MinStackBrute {
  constructor() {
    this.stack = [];
  }

  push(val) {
    this.stack.push(val);
  }

  pop() {
    this.stack.pop();
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    let min = Infinity;

    for (const value of this.stack) {
      min = Math.min(min, value);
    }

    return min;
  }
}

// --------------------------------------------------
// Approach 2: Optimized — Two Stacks
// --------------------------------------------------

// push: O(1)
// pop: O(1)
// top: O(1)
// getMin: O(1)
// Auxiliary Space: O(n)

class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = [];
  }

  push(val) {
    this.stack.push(val);

    if (
      this.minStack.length === 0 ||
      val <= this.minStack[this.minStack.length - 1]
    ) {
      this.minStack.push(val);
    }
  }

  pop() {
    const removed = this.stack.pop();

    if (removed === this.minStack[this.minStack.length - 1]) {
      this.minStack.pop();
    }
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "LeetCode example",
    commands: ["push", "push", "push", "getMin", "pop", "top", "getMin"],
    values: [-2, 0, -3],
    expected: [null, null, null, -3, null, 0, -2],
  },
  {
    name: "Increasing values",
    commands: ["push", "push", "push", "getMin", "pop", "getMin"],
    values: [1, 2, 3],
    expected: [null, null, null, 1, null, 1],
  },
  {
    name: "Decreasing values",
    commands: ["push", "push", "push", "getMin", "pop", "getMin"],
    values: [5, 3, 1],
    expected: [null, null, null, 1, null, 3],
  },
  {
    name: "Duplicate minimum values",
    commands: [
      "push",
      "push",
      "push",
      "getMin",
      "pop",
      "getMin",
      "pop",
      "getMin",
    ],
    values: [2, 1, 1],
    expected: [null, null, null, 1, null, 1, null, 2],
  },
  {
    name: "Negative values",
    commands: ["push", "push", "push", "getMin", "top", "pop", "getMin"],
    values: [-5, -10, -3],
    expected: [null, null, null, -10, -3, null, -10],
  },
  {
    name: "Single element",
    commands: ["push", "top", "getMin", "pop"],
    values: [42],
    expected: [null, 42, 42, null],
  },
];

function executeCommands(StackClass, testCase) {
  const stack = new StackClass();
  const output = [];
  let valueIndex = 0;

  for (const command of testCase.commands) {
    if (command === "push") {
      stack.push(testCase.values[valueIndex++]);
      output.push(null);
    } else if (command === "pop") {
      stack.pop();
      output.push(null);
    } else if (command === "top") {
      output.push(stack.top());
    } else if (command === "getMin") {
      output.push(stack.getMin());
    }
  }

  return output;
}

function runTests() {
  const results = testCases.map((testCase) => {
    const bruteOutput = executeCommands(MinStackBrute, testCase);
    const optimizedOutput = executeCommands(MinStack, testCase);

    const brutePassed =
      JSON.stringify(bruteOutput) === JSON.stringify(testCase.expected);

    const optimizedPassed =
      JSON.stringify(optimizedOutput) === JSON.stringify(testCase.expected);

    return {
      Test: testCase.name,
      Expected: JSON.stringify(testCase.expected),
      Brute: brutePassed ? "PASS" : "FAIL",
      Optimized: optimizedPassed ? "PASS" : "FAIL",
      Status: brutePassed && optimizedPassed ? "PASS" : "FAIL",
    };
  });

  console.table(results);

  const passed = results.filter((test) => test.Status === "PASS").length;
  const failed = results.length - passed;

  console.log(
    `Total: ${results.length} | Passed: ${passed} | Failed: ${failed}`,
  );
}

runTests();
