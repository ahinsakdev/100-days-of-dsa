/**
 * Implement Queue using Stacks
 * LeetCode: 232
 *
 * Implement FIFO queue using two stacks.
 */

// Approach 1: Two Stacks — Transfer Every Operation
// Push: O(n)
// Pop: O(n)
// Peek: O(n)
// Auxiliary Space: O(n)

class MyQueueBrute {
  constructor() {
    this.input = [];
    this.output = [];
  }

  push(x) {
    while (this.input.length > 0) {
      this.output.push(this.input.pop());
    }

    this.input.push(x);

    while (this.output.length > 0) {
      this.input.push(this.output.pop());
    }
  }

  pop() {
    return this.input.pop();
  }

  peek() {
    return this.input[this.input.length - 1];
  }

  empty() {
    return this.input.length === 0;
  }
}

// Approach 2: Two Stacks — Lazy Transfer
// Push: O(1)
// Pop: O(1) amortized
// Peek: O(1) amortized
// Auxiliary Space: O(n)

class MyQueue {
  constructor() {
    this.input = [];
    this.output = [];
  }

  push(x) {
    this.input.push(x);
  }

  transfer() {
    if (this.output.length === 0) {
      while (this.input.length > 0) {
        this.output.push(this.input.pop());
      }
    }
  }

  pop() {
    this.transfer();
    return this.output.pop();
  }

  peek() {
    this.transfer();
    return this.output[this.output.length - 1];
  }

  empty() {
    return this.input.length === 0 && this.output.length === 0;
  }
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    operations: [["push", 1], ["push", 2], ["peek"], ["pop"], ["empty"]],
    expected: [null, null, 1, 1, false],
  },
  {
    name: "Single element",
    operations: [["push", 5], ["pop"], ["empty"]],
    expected: [null, 5, true],
  },
  {
    name: "Multiple elements",
    operations: [
      ["push", 1],
      ["push", 2],
      ["push", 3],
      ["pop"],
      ["pop"],
      ["pop"],
      ["empty"],
    ],
    expected: [null, null, null, 1, 2, 3, true],
  },
  {
    name: "Peek without removing",
    operations: [["push", 10], ["peek"], ["peek"], ["empty"]],
    expected: [null, 10, 10, false],
  },
  {
    name: "Interleaved operations",
    operations: [
      ["push", 1],
      ["push", 2],
      ["pop"],
      ["push", 3],
      ["push", 4],
      ["pop"],
      ["peek"],
      ["pop"],
      ["pop"],
      ["empty"],
    ],
    expected: [null, null, 1, null, null, 2, 3, 3, 4, true],
  },
  {
    name: "Negative values",
    operations: [
      ["push", -1],
      ["push", -2],
      ["peek"],
      ["pop"],
      ["pop"],
      ["empty"],
    ],
    expected: [null, null, -1, -1, -2, true],
  },
  {
    name: "Repeated push and pop",
    operations: [
      ["push", 1],
      ["pop"],
      ["push", 2],
      ["pop"],
      ["push", 3],
      ["peek"],
      ["pop"],
      ["empty"],
    ],
    expected: [null, 1, null, 2, null, 3, 3, true],
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function executeOperations(QueueClass, operations) {
  const queue = new QueueClass();
  const result = [];

  for (const [operation, value] of operations) {
    switch (operation) {
      case "push":
        queue.push(value);
        result.push(null);
        break;

      case "pop":
        result.push(queue.pop());
        break;

      case "peek":
        result.push(queue.peek());
        break;

      case "empty":
        result.push(queue.empty());
        break;
    }
  }

  return result;
}

function runTests() {
  const results = testCases.map(({ name, operations, expected }) => {
    const bruteResult = executeOperations(MyQueueBrute, operations);

    const optimizedResult = executeOperations(MyQueue, operations);

    const brutePassed =
      JSON.stringify(bruteResult) === JSON.stringify(expected);

    const optimizedPassed =
      JSON.stringify(optimizedResult) === JSON.stringify(expected);

    return {
      Test: name,
      Expected: JSON.stringify(expected),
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
