/**
 * ============================================================
 * Problem: Gas Station
 * LeetCode: https://leetcode.com/problems/gas-station/
 * Difficulty: Medium
 * Topics: Array, Greedy
 * ============================================================
 *
 * Problem:
 * There are n gas stations arranged in a circular route.
 *
 * gas[i] represents the amount of gas available at station i.
 * cost[i] represents the gas required to reach the next station.
 *
 * Find the starting station index that allows completing
 * the entire circular journey.
 *
 * Return -1 if no valid starting station exists.
 *
 * ============================================================
 * APPROACH 1: BRUTE FORCE
 * ============================================================
 *
 * Intuition:
 * Try every station as a starting point.
 * Simulate the complete journey from each starting point.
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */

function canCompleteCircuitBruteForce(gas, cost) {
  const n = gas.length;

  for (let start = 0; start < n; start++) {
    let tank = 0;
    let completed = true;

    for (let count = 0; count < n; count++) {
      const current = (start + count) % n;

      tank += gas[current];
      tank -= cost[current];

      if (tank < 0) {
        completed = false;
        break;
      }
    }

    if (completed) {
      return start;
    }
  }

  return -1;
}

/**
 * ============================================================
 * APPROACH 2: GREEDY (OPTIMAL)
 * ============================================================
 *
 * Intuition:
 *
 * Calculate the difference between gas and cost at each station.
 *
 * If the running gas becomes negative, the current starting
 * candidate and every station in the failed segment can be
 * eliminated.
 *
 * Reset the candidate to the next station.
 *
 * Finally, check whether total gas is sufficient.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

function canCompleteCircuit(gas, cost) {
  let totalGas = 0;
  let currentGas = 0;
  let start = 0;

  for (let i = 0; i < gas.length; i++) {
    const netGas = gas[i] - cost[i];

    totalGas += netGas;
    currentGas += netGas;

    if (currentGas < 0) {
      start = i + 1;
      currentGas = 0;
    }
  }

  return totalGas < 0 ? -1 : start;
}

/**
 * ============================================================
 * TEST CASES
 * ============================================================
 */

const testCases = [
  {
    gas: [1, 2, 3, 4, 5],
    cost: [3, 4, 5, 1, 2],
    expected: 3,
  },
  {
    gas: [2, 3, 4],
    cost: [3, 4, 3],
    expected: -1,
  },
  {
    gas: [5],
    cost: [4],
    expected: 0,
  },
  {
    gas: [4],
    cost: [5],
    expected: -1,
  },
  {
    gas: [3, 1, 1],
    cost: [1, 2, 2],
    expected: 0,
  },
  {
    gas: [2, 0, 1],
    cost: [1, 1, 1],
    expected: 0,
  },
  {
    gas: [1, 2, 3],
    cost: [2, 2, 2],
    expected: 1,
  },
];

/**
 * ============================================================
 * TEST RUNNER
 * ============================================================
 */

console.log("Gas Station");
console.log("===========");

testCases.forEach(({ gas, cost, expected }, index) => {
  const bruteResult = canCompleteCircuitBruteForce(gas, cost);
  const optimalResult = canCompleteCircuit(gas, cost);

  const passed = bruteResult === expected && optimalResult === expected;

  console.log(`Test ${index + 1}: ${passed ? "PASSED" : "FAILED"}`);
  console.log(`Gas: ${JSON.stringify(gas)}`);
  console.log(`Cost: ${JSON.stringify(cost)}`);
  console.log(`Expected: ${expected}`);
  console.log(`Brute Force: ${bruteResult}`);
  console.log(`Greedy: ${optimalResult}`);
  console.log("-------------------------");
});
