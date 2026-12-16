/**
 * Problem: Asteroid Collision
 * LeetCode: https://leetcode.com/problems/asteroid-collision/
 * Difficulty: Medium
 * Topics: Stack, Array, Simulation
 *
 * Positive asteroid = Moving right
 * Negative asteroid = Moving left
 *
 * Goal:
 * Return the state of asteroids after all possible collisions.
 */

// ============================================================
// Approach 1: Brute Force
// Time Complexity: O(n²)
// Auxiliary Space: O(n)
// ============================================================

function asteroidCollisionBruteForce(asteroids) {
  const result = [...asteroids];

  let hasCollision = true;

  while (hasCollision) {
    hasCollision = false;

    for (let i = 0; i < result.length - 1; i++) {
      const left = result[i];
      const right = result[i + 1];

      // Collision occurs only when:
      // Left asteroid moves right and right asteroid moves left.
      if (left > 0 && right < 0) {
        hasCollision = true;

        if (left === Math.abs(right)) {
          // Both asteroids explode.
          result.splice(i, 2);
        } else if (left < Math.abs(right)) {
          // Left asteroid explodes.
          result.splice(i, 1);
        } else {
          // Right asteroid explodes.
          result.splice(i + 1, 1);
        }

        // Restart scanning after resolving one collision.
        break;
      }
    }
  }

  return result;
}

// ============================================================
// Approach 2: Optimized Stack
// Time Complexity: O(n)
// Auxiliary Space: O(n)
// ============================================================

function asteroidCollision(asteroids) {
  const stack = [];

  for (const asteroid of asteroids) {
    let destroyed = false;

    while (asteroid < 0 && stack.length > 0 && stack[stack.length - 1] > 0) {
      const top = stack[stack.length - 1];

      if (top < Math.abs(asteroid)) {
        // Previous asteroid is smaller and explodes.
        stack.pop();
      } else if (top === Math.abs(asteroid)) {
        // Both asteroids have equal size.
        stack.pop();
        destroyed = true;
        break;
      } else {
        // Current asteroid is smaller and explodes.
        destroyed = true;
        break;
      }
    }

    // Add the current asteroid if it survives.
    if (!destroyed) {
      stack.push(asteroid);
    }
  }

  return stack;
}

// ============================================================
// Test Cases
// ============================================================

const testCases = [
  {
    input: [5, 10, -5],
    expected: [5, 10],
  },
  {
    input: [8, -8],
    expected: [],
  },
  {
    input: [10, 2, -5],
    expected: [10],
  },
  {
    input: [3, 5, -6],
    expected: [-6],
  },
  {
    input: [-2, -1, 1, 2],
    expected: [-2, -1, 1, 2],
  },
  {
    input: [1, -2, -2, -2],
    expected: [-2, -2, -2],
  },
  {
    input: [1, -1, 1, -1],
    expected: [],
  },
  {
    input: [4, 3, 2, -1],
    expected: [4, 3, 2],
  },
  {
    input: [-2, -2, 2, 2],
    expected: [-2, -2, 2, 2],
  },
  {
    input: [1, 2, 3, -3],
    expected: [1, 2],
  },
];

// ============================================================
// Test Runner
// ============================================================

function runTests() {
  const approaches = [
    {
      name: "Brute Force",
      solve: asteroidCollisionBruteForce,
    },
    {
      name: "Optimized Stack",
      solve: asteroidCollision,
    },
  ];

  const results = [];

  for (const approach of approaches) {
    for (let i = 0; i < testCases.length; i++) {
      const { input, expected } = testCases[i];

      const actual = approach.solve([...input]);

      const passed = JSON.stringify(actual) === JSON.stringify(expected);

      results.push({
        Approach: approach.name,
        Test: i + 1,
        Input: JSON.stringify(input),
        Expected: JSON.stringify(expected),
        Actual: JSON.stringify(actual),
        Status: passed ? "PASS" : "FAIL",
      });
    }
  }

  console.table(results);

  const total = results.length;
  const passed = results.filter((result) => result.Status === "PASS").length;
  const failed = total - passed;

  console.log(`Total: ${total} | Passed: ${passed} | Failed: ${failed}`);
}

runTests();
