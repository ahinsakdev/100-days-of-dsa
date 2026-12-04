/**
 * ============================================================
 * DAY 04 - PROBLEM 02: PRODUCT OF ARRAY EXCEPT SELF
 * ============================================================
 *
 * LeetCode: 238
 * Difficulty: Medium
 *
 * Problem Link:
 * https://leetcode.com/problems/product-of-array-except-self/
 *
 * Topics:
 * - Array
 * - Prefix Product
 * - Suffix Product
 *
 * ------------------------------------------------------------
 * PROBLEM STATEMENT
 * ------------------------------------------------------------
 *
 * Given an integer array nums, return an array answer such
 * that answer[i] is equal to the product of all elements
 * of nums except nums[i].
 *
 * The product of any prefix or suffix of nums is guaranteed
 * to fit in a 32-bit integer.
 *
 * You must write an algorithm that runs in O(n) time and
 * without using the division operation.
 *
 * Example:
 *
 * Input:  [1, 2, 3, 4]
 * Output: [24, 12, 8, 6]
 *
 * Explanation:
 *
 * answer[0] = 2 * 3 * 4 = 24
 * answer[1] = 1 * 3 * 4 = 12
 * answer[2] = 1 * 2 * 4 = 8
 * answer[3] = 1 * 2 * 3 = 6
 *
 * ============================================================
 * APPROACH 1: BRUTE FORCE
 * ============================================================
 *
 * INTUITION:
 *
 * For every index i, calculate the product of all elements
 * except the element at index i.
 *
 * Use a nested loop:
 *
 * Outer loop:
 * Select the element that should be excluded.
 *
 * Inner loop:
 * Multiply every other element.
 *
 * TIME COMPLEXITY: O(n²)
 * SPACE COMPLEXITY: O(1) auxiliary space
 *
 * ============================================================
 */

function productExceptSelfBruteForce(nums) {
  const n = nums.length;
  const answer = new Array(n);

  for (let i = 0; i < n; i++) {
    let product = 1;

    for (let j = 0; j < n; j++) {
      // Skip the current index.
      if (i !== j) {
        product *= nums[j];
      }
    }

    answer[i] = product;
  }

  return answer;
}

/**
 * ============================================================
 * APPROACH 2: PREFIX + SUFFIX ARRAYS
 * ============================================================
 *
 * INTUITION:
 *
 * For every index i:
 *
 * answer[i] = prefix[i] * suffix[i]
 *
 * PREFIX:
 * Product of all elements before the current index.
 *
 * SUFFIX:
 * Product of all elements after the current index.
 *
 * Example:
 *
 * nums   = [1, 2, 3, 4]
 *
 * prefix = [1, 1, 2, 6]
 * suffix = [24, 12, 4, 1]
 *
 * answer = [24, 12, 8, 6]
 *
 * TIME COMPLEXITY: O(n)
 * SPACE COMPLEXITY: O(n)
 *
 * ============================================================
 */

function productExceptSelfPrefixSuffix(nums) {
  const n = nums.length;

  // Store products of elements to the left.
  const prefix = new Array(n).fill(1);

  // Store products of elements to the right.
  const suffix = new Array(n).fill(1);

  // ----------------------------------------------------------
  // STEP 1: Calculate prefix products.
  // ----------------------------------------------------------

  for (let i = 1; i < n; i++) {
    prefix[i] = prefix[i - 1] * nums[i - 1];
  }

  // ----------------------------------------------------------
  // STEP 2: Calculate suffix products.
  // ----------------------------------------------------------

  for (let i = n - 2; i >= 0; i--) {
    suffix[i] = suffix[i + 1] * nums[i + 1];
  }

  // ----------------------------------------------------------
  // STEP 3: Multiply prefix and suffix products.
  // ----------------------------------------------------------

  const answer = new Array(n);

  for (let i = 0; i < n; i++) {
    answer[i] = prefix[i] * suffix[i];
  }

  return answer;
}

/**
 * ============================================================
 * APPROACH 3: OPTIMIZED PREFIX + SUFFIX
 * ============================================================
 *
 * INTUITION:
 *
 * We don't need two separate arrays to store prefix and
 * suffix products.
 *
 * We can use the output array itself to store prefix products.
 *
 * Then, traverse backwards and multiply each position by
 * a running suffix product.
 *
 * TWO PASSES:
 *
 * PASS 1:
 * Calculate prefix products and store them in answer.
 *
 * PASS 2:
 * Calculate suffix products using a running variable and
 * multiply them into answer.
 *
 * Example:
 *
 * nums = [1, 2, 3, 4]
 *
 * After prefix pass:
 * answer = [1, 1, 2, 6]
 *
 * After suffix pass:
 * answer = [24, 12, 8, 6]
 *
 * TIME COMPLEXITY: O(n)
 *
 * AUXILIARY SPACE COMPLEXITY: O(1)
 *
 * The output array is excluded from auxiliary space.
 *
 * ============================================================
 */

function productExceptSelfOptimized(nums) {
  const n = nums.length;

  // Output array initially contains 1 at every position.
  const answer = new Array(n).fill(1);

  // ----------------------------------------------------------
  // PASS 1: PREFIX PRODUCTS
  // ----------------------------------------------------------

  let prefix = 1;

  for (let i = 0; i < n; i++) {
    // Store the product of all elements before index i.
    answer[i] = prefix;

    // Include the current element for the next iteration.
    prefix *= nums[i];
  }

  // ----------------------------------------------------------
  // PASS 2: SUFFIX PRODUCTS
  // ----------------------------------------------------------

  let suffix = 1;

  for (let i = n - 1; i >= 0; i--) {
    // Multiply the stored prefix by the suffix product.
    answer[i] *= suffix;

    // Include the current element for the next iteration.
    suffix *= nums[i];
  }

  return answer;
}

/**
 * ============================================================
 * TEST CASES
 * ============================================================
 */

const productExceptSelfTestCases = [
  {
    name: "Example 1 - Positive numbers",
    input: [1, 2, 3, 4],
    expected: [24, 12, 8, 6],
  },
  {
    name: "Example 2 - Negative numbers",
    input: [-1, 1, 0, -3, 3],
    expected: [0, 0, 9, 0, 0],
  },
  {
    name: "Array containing one zero",
    input: [1, 2, 0, 4],
    expected: [0, 0, 8, 0],
  },
  {
    name: "Array containing two zeroes",
    input: [0, 0, 2, 3],
    expected: [0, 0, 0, 0],
  },
  {
    name: "Array containing three zeroes",
    input: [0, 0, 0],
    expected: [0, 0, 0],
  },
  {
    name: "Negative and positive numbers",
    input: [-1, -2, -3, -4],
    expected: [-24, -12, -8, -6],
  },
  {
    name: "Two elements",
    input: [5, 9],
    expected: [9, 5],
  },
  {
    name: "Single element - Generalized edge case",
    input: [5],
    expected: [1],
  },
  {
    name: "Empty array - Generalized edge case",
    input: [],
    expected: [],
  },
];

/**
 * ============================================================
 * TEST RUNNER
 * ============================================================
 */

// Compare two arrays element by element.
function arraysAreEqual(actual, expected) {
  if (actual.length !== expected.length) {
    return false;
  }

  for (let i = 0; i < actual.length; i++) {
    if (actual[i] !== expected[i]) {
      return false;
    }
  }

  return true;
}

function runProductExceptSelfTests() {
  const approaches = [
    {
      name: "Brute Force",
      solve: productExceptSelfBruteForce,
    },
    {
      name: "Prefix + Suffix Arrays",
      solve: productExceptSelfPrefixSuffix,
    },
    {
      name: "Optimized Prefix + Suffix",
      solve: productExceptSelfOptimized,
    },
  ];

  for (const approach of approaches) {
    console.log(`\n========================================`);
    console.log(`Testing: ${approach.name}`);
    console.log(`========================================`);

    let passed = 0;
    let failed = 0;

    for (const test of productExceptSelfTestCases) {
      const input = [...test.input];
      const result = approach.solve(input);

      const isPassed = arraysAreEqual(result, test.expected);

      if (isPassed) {
        passed++;
        console.log(`PASS: ${test.name}`);
      } else {
        failed++;
        console.log(`FAIL: ${test.name}`);
        console.log("Input:", test.input);
        console.log("Expected:", test.expected);
        console.log("Received:", result);
      }
    }

    console.log("----------------------------------------");
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`Total:  ${productExceptSelfTestCases.length}`);
  }
}

// Run all tests.
runProductExceptSelfTests();

/**
 * ============================================================
 * KEY TAKEAWAYS
 * ============================================================
 *
 * 1. Brute force recalculates the product for every index.
 *
 * 2. Prefix products represent everything to the left.
 *
 * 3. Suffix products represent everything to the right.
 *
 * 4. Multiplying prefix and suffix gives the answer for
 *    the current index.
 *
 * 5. We can optimize space by storing prefix products
 *    directly in the output array.
 *
 * 6. A running suffix variable completes the solution.
 *
 * 7. No division is required, so zeroes are handled naturally.
 *
 * 8. The optimal solution takes O(n) time and O(1)
 *    auxiliary space, excluding the output array.
 *
 * ============================================================
 */
