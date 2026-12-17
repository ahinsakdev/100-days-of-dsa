/*
 * Day 17 - Trapping Rain Water
 *
 * Problem:
 * Given an elevation map, calculate how much rainwater
 * can be trapped between the bars.
 *
 * Approach 1: Brute Force
 * Time: O(n²)
 * Auxiliary Space: O(1)
 *
 * Approach 2: Prefix + Suffix Arrays
 * Time: O(n)
 * Auxiliary Space: O(n)
 *
 * Approach 3: Optimized Two Pointers
 * Time: O(n)
 * Auxiliary Space: O(1)
 */

// --------------------------------------------------
// Approach 1: Brute Force
// --------------------------------------------------

function trapBruteForce(height) {
  const n = height.length;
  let totalWater = 0;

  for (let i = 0; i < n; i++) {
    let leftMax = 0;
    let rightMax = 0;

    // Find tallest bar on the left.
    for (let left = 0; left <= i; left++) {
      leftMax = Math.max(leftMax, height[left]);
    }

    // Find tallest bar on the right.
    for (let right = i; right < n; right++) {
      rightMax = Math.max(rightMax, height[right]);
    }

    const waterLevel = Math.min(leftMax, rightMax);
    totalWater += waterLevel - height[i];
  }

  return totalWater;
}

// --------------------------------------------------
// Approach 2: Prefix + Suffix Arrays
// --------------------------------------------------

function trapPrefixSuffix(height) {
  const n = height.length;

  if (n === 0) return 0;

  const leftMax = new Array(n);
  const rightMax = new Array(n);

  // Build prefix maximum array.
  leftMax[0] = height[0];

  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], height[i]);
  }

  // Build suffix maximum array.
  rightMax[n - 1] = height[n - 1];

  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], height[i]);
  }

  // Calculate trapped water.
  let totalWater = 0;

  for (let i = 0; i < n; i++) {
    const waterLevel = Math.min(leftMax[i], rightMax[i]);

    totalWater += waterLevel - height[i];
  }

  return totalWater;
}

// --------------------------------------------------
// Approach 3: Optimized Two Pointers
// --------------------------------------------------

function trapTwoPointers(height) {
  let left = 0;
  let right = height.length - 1;

  let leftMax = 0;
  let rightMax = 0;

  let totalWater = 0;

  while (left < right) {
    if (height[left] <= height[right]) {
      if (height[left] >= leftMax) {
        leftMax = height[left];
      } else {
        totalWater += leftMax - height[left];
      }

      left++;
    } else {
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        totalWater += rightMax - height[right];
      }

      right--;
    }
  }

  return totalWater;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    input: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
    expected: 6,
  },
  {
    input: [4, 2, 0, 3, 2, 5],
    expected: 9,
  },
  {
    input: [1, 2, 3, 4, 5],
    expected: 0,
  },
  {
    input: [5, 4, 3, 2, 1],
    expected: 0,
  },
  {
    input: [3, 0, 2, 0, 4],
    expected: 7,
  },
  {
    input: [2, 0, 2],
    expected: 2,
  },
  {
    input: [1, 1, 1],
    expected: 0,
  },
  {
    input: [5],
    expected: 0,
  },
  {
    input: [5, 4, 1, 2],
    expected: 1,
  },
  {
    input: [4, 2, 3],
    expected: 1,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = [];

  let passed = 0;
  let failed = 0;

  testCases.forEach(({ input, expected }, index) => {
    const bruteResult = trapBruteForce(input);
    const prefixResult = trapPrefixSuffix(input);
    const optimizedResult = trapTwoPointers(input);

    const brutePassed = bruteResult === expected;
    const prefixPassed = prefixResult === expected;
    const optimizedPassed = optimizedResult === expected;

    const allPassed = brutePassed && prefixPassed && optimizedPassed;

    if (allPassed) {
      passed++;
    } else {
      failed++;
    }

    results.push({
      Test: index + 1,
      Input: JSON.stringify(input),
      Expected: expected,
      Brute: bruteResult,
      PrefixSuffix: prefixResult,
      TwoPointers: optimizedResult,
      Status: allPassed ? "PASS" : "FAIL",
    });
  });

  console.table(results);

  console.log("\nTest Summary");
  console.log("Total:", testCases.length);
  console.log("Passed:", passed);
  console.log("Failed:", failed);
}

runTests();
