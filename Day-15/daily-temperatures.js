/**
 * Problem: Daily Temperatures
 * LeetCode: 739
 *
 * For each day, find the number of days until a warmer
 * temperature. Return 0 if no warmer day exists.
 */

// --------------------------------------------------
// Approach 1: Brute Force
// --------------------------------------------------

// Time Complexity: O(n²)
// Auxiliary Space: O(1), excluding the output array

function dailyTemperaturesBrute(temperatures) {
  const result = Array(temperatures.length).fill(0);

  for (let i = 0; i < temperatures.length; i++) {
    for (let j = i + 1; j < temperatures.length; j++) {
      if (temperatures[j] > temperatures[i]) {
        result[i] = j - i;
        break;
      }
    }
  }

  return result;
}

// --------------------------------------------------
// Approach 2: Optimized — Monotonic Decreasing Stack
// --------------------------------------------------

// Time Complexity: O(n)
// Auxiliary Space: O(n), excluding the output array

function dailyTemperatures(temperatures) {
  const result = Array(temperatures.length).fill(0);
  const stack = [];

  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length > 0 &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      const previousIndex = stack.pop();

      result[previousIndex] = i - previousIndex;
    }

    stack.push(i);
  }

  return result;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "LeetCode example",
    input: [73, 74, 75, 71, 69, 72, 76, 73],
    expected: [1, 1, 4, 2, 1, 1, 0, 0],
  },
  {
    name: "Strictly increasing",
    input: [30, 40, 50, 60],
    expected: [1, 1, 1, 0],
  },
  {
    name: "Strictly decreasing",
    input: [60, 50, 40, 30],
    expected: [0, 0, 0, 0],
  },
  {
    name: "Three temperatures",
    input: [30, 60, 90],
    expected: [1, 1, 0],
  },
  {
    name: "All equal temperatures",
    input: [50, 50, 50, 50],
    expected: [0, 0, 0, 0],
  },
  {
    name: "Single element",
    input: [30],
    expected: [0],
  },
  {
    name: "Two elements with warmer next day",
    input: [30, 40],
    expected: [1, 0],
  },
  {
    name: "Two elements without warmer next day",
    input: [40, 30],
    expected: [0, 0],
  },
  {
    name: "Duplicate peaks",
    input: [70, 75, 75, 80],
    expected: [1, 2, 1, 0],
  },
  {
    name: "Alternating temperatures",
    input: [30, 50, 40, 60, 35, 70],
    expected: [1, 2, 1, 2, 1, 0],
  },
  {
    name: "Negative temperatures",
    input: [-10, -5, -8, 0],
    expected: [1, 2, 1, 0],
  },
];

function runTests() {
  const results = testCases.map((testCase) => {
    const bruteOutput = dailyTemperaturesBrute(testCase.input);
    const optimizedOutput = dailyTemperatures(testCase.input);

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
