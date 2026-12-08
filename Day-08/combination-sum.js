/**
 * Combination Sum
 * LeetCode: 39
 *
 * Given an array of distinct integers candidates and a target integer,
 * return a list of all unique combinations of candidates where the
 * chosen numbers sum to target.
 *
 * You may use the same number an unlimited number of times.
 */

// Approach 1: Brute Force
// Time Complexity: Exponential; explores candidate permutations
// Auxiliary Space: O(T/m + k), including recursion path and deduplication set
// where T = target, m = minimum candidate, and k = stored unique combinations

function combinationSumBrute(candidates, target) {
  const combinations = new Set();
  const current = [];

  const sorted = [...candidates].sort((a, b) => a - b);

  function backtrack(remaining) {
    if (remaining === 0) {
      const combination = [...current].sort((a, b) => a - b);

      combinations.add(JSON.stringify(combination));
      return;
    }

    for (let i = 0; i < sorted.length; i++) {
      const candidate = sorted[i];

      if (candidate > remaining) {
        break;
      }

      current.push(candidate);

      backtrack(remaining - candidate);

      current.pop();
    }
  }

  backtrack(target);

  return [...combinations].map((combination) => JSON.parse(combination));
}

// Approach 2: Backtracking (Optimized)
// Time Complexity: Exponential search; avoids exploring duplicate permutations
// Auxiliary Space: O(T/m) for recursion and current combination,
// excluding output storage and sorting overhead

function combinationSum(candidates, target) {
  const result = [];
  const current = [];

  const sorted = [...candidates].sort((a, b) => a - b);

  function backtrack(start, remaining) {
    if (remaining === 0) {
      result.push([...current]);
      return;
    }

    for (let i = start; i < sorted.length; i++) {
      const candidate = sorted[i];

      if (candidate > remaining) {
        break;
      }

      current.push(candidate);

      backtrack(i, remaining - candidate);

      current.pop();
    }
  }

  backtrack(0, target);

  return result;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Example 1",
    input: [2, 3, 6, 7],
    target: 7,
    expected: [[2, 2, 3], [7]],
  },
  {
    name: "Example 2",
    input: [2, 3, 5],
    target: 8,
    expected: [
      [2, 2, 2, 2],
      [2, 3, 3],
      [3, 5],
    ],
  },
  {
    name: "Example 3",
    input: [2],
    target: 1,
    expected: [],
  },
  {
    name: "Single candidate repeated",
    input: [3],
    target: 9,
    expected: [[3, 3, 3]],
  },
  {
    name: "No valid combination",
    input: [4, 6],
    target: 5,
    expected: [],
  },
  {
    name: "Target smaller than all candidates",
    input: [5, 8, 10],
    target: 3,
    expected: [],
  },
  {
    name: "Empty candidates",
    input: [],
    target: 7,
    expected: [],
  },
];

// Normalize combinations because output ordering is not significant.
function normalizeCombinations(combinations) {
  return combinations
    .map((combination) => [...combination].sort((a, b) => a - b))
    .map(JSON.stringify)
    .sort();
}

function runTests() {
  const results = testCases.map(({ name, input, target, expected }) => {
    const bruteResult = combinationSumBrute(input, target);
    const optimizedResult = combinationSum(input, target);

    const normalizedExpected = JSON.stringify(normalizeCombinations(expected));

    const brutePassed =
      JSON.stringify(normalizeCombinations(bruteResult)) === normalizedExpected;

    const optimizedPassed =
      JSON.stringify(normalizeCombinations(optimizedResult)) ===
      normalizedExpected;

    return {
      Test: name,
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
