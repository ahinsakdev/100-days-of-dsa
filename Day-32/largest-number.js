/*
 * Problem: Largest Number
 * LeetCode: 179
 */

// ------------------------------------
// 1. Brute Force — Selection Approach
// ------------------------------------

function largestNumberBrute(nums) {
  const arr = nums.map(String);
  const result = [];

  while (arr.length > 0) {
    let bestIndex = 0;

    for (let i = 1; i < arr.length; i++) {
      const current = arr[bestIndex];
      const candidate = arr[i];

      if (candidate + current > current + candidate) {
        bestIndex = i;
      }
    }

    result.push(arr[bestIndex]);
    arr.splice(bestIndex, 1);
  }

  const answer = result.join("");

  return answer[0] === "0" ? "0" : answer;
}

// ------------------------------------
// 2. Optimized — Custom Sorting
// ------------------------------------

function largestNumberOptimized(nums) {
  const arr = nums.map(String);

  arr.sort((a, b) => {
    return (b + a).localeCompare(a + b);
  });

  const answer = arr.join("");

  return answer[0] === "0" ? "0" : answer;
}

// ------------------------------------
// Test Cases
// ------------------------------------

const testCases = [
  { input: [10, 2], expected: "210" },
  { input: [3, 30, 34, 5, 9], expected: "9534330" },
  { input: [1], expected: "1" },
  { input: [10], expected: "10" },
  { input: [0, 0], expected: "0" },
  { input: [0, 0, 0], expected: "0" },
  { input: [12, 121], expected: "12121" },
  { input: [8308, 8308, 830], expected: "83088308830" },
  { input: [432, 43243], expected: "43243432" },
  {
    input: [999999998, 999999997, 999999999],
    expected: "999999999999999998999999997",
  },
];

function runTests(name, solution) {
  console.log(`\n========== ${name} ==========`);

  const results = testCases.map((test, index) => {
    const actual = solution(test.input);
    const passed = actual === test.expected;

    return {
      Test: index + 1,
      Input: test.input,
      Expected: test.expected,
      Actual: actual,
      Status: passed ? "PASS" : "FAIL",
    };
  });

  console.table(results);

  const passed = results.filter((result) => result.Status === "PASS").length;

  console.log(`Passed: ${passed}/${testCases.length}`);
}

runTests("Brute Force", largestNumberBrute);
runTests("Optimized", largestNumberOptimized);
