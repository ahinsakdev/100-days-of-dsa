/**
 * Sliding Window Maximum
 * LeetCode: 239
 *
 * Given an integer array nums and window size k,
 * return the maximum value in every sliding window.
 */

// Approach 1: Brute Force
// Time Complexity: O(n * k)
// Auxiliary Space: O(1) excluding output

function maxSlidingWindowBrute(nums, k) {
  const result = [];

  for (let i = 0; i <= nums.length - k; i++) {
    let max = -Infinity;

    for (let j = i; j < i + k; j++) {
      max = Math.max(max, nums[j]);
    }

    result.push(max);
  }

  return result;
}

// Approach 2: Monotonic Deque
// Time Complexity: O(n)
// Auxiliary Space: O(k)

function maxSlidingWindow(nums, k) {
  const deque = [];
  let head = 0;

  const result = [];

  for (let i = 0; i < nums.length; i++) {
    // Step 1: Remove indices outside the current window.
    while (head < deque.length && deque[head] <= i - k) {
      head++;
    }

    // Step 2: Maintain decreasing order of values.
    while (head < deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }

    // Step 3: Add current index.
    deque.push(i);

    // Step 4: Record maximum once the first window is complete.
    if (i >= k - 1) {
      result.push(nums[deque[head]]);
    }

    // Compact the deque occasionally to avoid retaining
    // expired indices indefinitely.
    if (head > 1000 && head * 2 > deque.length) {
      deque.splice(0, head);
      head = 0;
    }
  }

  return result;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    nums: [1, 3, -1, -3, 5, 3, 6, 7],
    k: 3,
    expected: [3, 3, 5, 5, 6, 7],
  },
  {
    name: "Example 2",
    nums: [1],
    k: 1,
    expected: [1],
  },
  {
    name: "Window size equals array length",
    nums: [1, 3, 2, 5, 4],
    k: 5,
    expected: [5],
  },
  {
    name: "Window size one",
    nums: [4, 2, 12, 3],
    k: 1,
    expected: [4, 2, 12, 3],
  },
  {
    name: "All increasing",
    nums: [1, 2, 3, 4, 5],
    k: 3,
    expected: [3, 4, 5],
  },
  {
    name: "All decreasing",
    nums: [5, 4, 3, 2, 1],
    k: 3,
    expected: [5, 4, 3],
  },
  {
    name: "All negative",
    nums: [-7, -3, -5, -2, -8],
    k: 2,
    expected: [-3, -3, -2, -2],
  },
  {
    name: "Duplicate maximum values",
    nums: [5, 5, 5, 5, 5],
    k: 3,
    expected: [5, 5, 5],
  },
  {
    name: "Maximum expires from window",
    nums: [9, 1, 2, 3, 4],
    k: 2,
    expected: [9, 2, 3, 4],
  },
  {
    name: "Mixed positive and negative",
    nums: [-1, 2, -3, 4, -5, 6],
    k: 3,
    expected: [2, 4, 4, 6],
  },
  {
    name: "Large window with duplicates",
    nums: [1, 3, 3, 2, 5, 5, 4],
    k: 4,
    expected: [3, 5, 5, 5],
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map(({ name, nums, k, expected }) => {
    const bruteResult = maxSlidingWindowBrute(nums, k);
    const optimizedResult = maxSlidingWindow(nums, k);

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
