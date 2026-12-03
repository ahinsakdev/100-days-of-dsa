/*
 * ============================================================
 * DAY 03 - PROBLEM 01
 * BEST TIME TO BUY AND SELL STOCK
 * ============================================================
 *
 * LeetCode: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
 * Difficulty: Easy
 * Topics: Array, Greedy, Dynamic Programming
 *
 * PROBLEM:
 * You are given an array prices where prices[i] is the price
 * of a given stock on the ith day.
 *
 * You want to maximize your profit by choosing a single day
 * to buy one stock and choosing a different day in the future
 * to sell that stock.
 *
 * Return the maximum profit you can achieve.
 *
 * If you cannot achieve any profit, return 0.
 *
 * Example 1:
 * Input:  [7, 1, 5, 3, 6, 4]
 * Output: 5
 *
 * Explanation:
 * Buy on day 2 (price = 1)
 * Sell on day 5 (price = 6)
 * Profit = 6 - 1 = 5
 *
 * Example 2:
 * Input:  [7, 6, 4, 3, 1]
 * Output: 0
 *
 * Explanation:
 * No profitable transaction is possible.
 *
 * ============================================================
 * APPROACH 1: BRUTE FORCE
 * ============================================================
 *
 * INTUITION:
 * Try every possible buying day and every possible selling day.
 *
 * The selling day must always be after the buying day.
 *
 * Calculate the profit for every valid pair and maintain
 * the maximum profit.
 *
 * TIME COMPLEXITY: O(n^2)
 * SPACE COMPLEXITY: O(1)
 */

function maxProfitBruteForce(prices) {
  let maxProfit = 0;

  for (let buy = 0; buy < prices.length; buy++) {
    for (let sell = buy + 1; sell < prices.length; sell++) {
      const profit = prices[sell] - prices[buy];

      maxProfit = Math.max(maxProfit, profit);
    }
  }

  return maxProfit;
}

/*
 * ============================================================
 * APPROACH 2: GREEDY - ONE PASS
 * ============================================================
 *
 * INTUITION:
 * To maximize profit, we want to buy at the lowest price
 * seen so far and sell at the current day's price.
 *
 * Maintain two variables:
 *
 * 1. minPrice:
 *    The minimum stock price encountered so far.
 *
 * 2. maxProfit:
 *    The maximum profit found so far.
 *
 * For every day:
 *
 * - Update the minimum buying price.
 * - Calculate the profit if we sell today.
 * - Update the maximum profit.
 *
 * We only need one traversal of the array.
 *
 * TIME COMPLEXITY: O(n)
 * SPACE COMPLEXITY: O(1)
 */

function maxProfitGreedy(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;

  for (const price of prices) {
    minPrice = Math.min(minPrice, price);

    const profit = price - minPrice;

    maxProfit = Math.max(maxProfit, profit);
  }

  return maxProfit;
}

/*
 * ============================================================
 * APPROACH 3: DYNAMIC PROGRAMMING
 * ============================================================
 *
 * INTUITION:
 * Define dp[i] as the maximum profit we can achieve
 * considering prices from day 0 through day i.
 *
 * At each day, we have two choices:
 *
 * 1. Do not sell today:
 *    Keep the previous maximum profit.
 *
 * 2. Sell today:
 *    Current price - minimum price seen before today.
 *
 * TRANSITION:
 *
 * dp[i] = Math.max(
 *   dp[i - 1],
 *   prices[i] - minPrice
 * );
 *
 * After calculating today's profit, update minPrice.
 *
 * The answer is dp[n - 1].
 *
 * TIME COMPLEXITY: O(n)
 * SPACE COMPLEXITY: O(n)
 *
 * NOTE:
 * This is the explicit DP version. The space-optimized
 * version is the Greedy approach above, which uses O(1)
 * extra space.
 */

function maxProfitDP(prices) {
  const n = prices.length;

  if (n === 0) return 0;

  const dp = new Array(n).fill(0);

  let minPrice = prices[0];

  for (let i = 1; i < n; i++) {
    const todayProfit = prices[i] - minPrice;

    dp[i] = Math.max(dp[i - 1], todayProfit);

    minPrice = Math.min(minPrice, prices[i]);
  }

  return dp[n - 1];
}

/*
 * ============================================================
 * TEST CASES
 * ============================================================
 */

const testCases = [
  {
    input: [7, 1, 5, 3, 6, 4],
    expected: 5,
  },
  {
    input: [7, 6, 4, 3, 1],
    expected: 0,
  },
  {
    input: [1, 2],
    expected: 1,
  },
  {
    input: [2, 4, 1],
    expected: 2,
  },
  {
    input: [3, 2, 6, 5, 0, 3],
    expected: 4,
  },
  {
    input: [1],
    expected: 0,
  },
  {
    input: [5, 5, 5, 5],
    expected: 0,
  },
  {
    input: [2, 1, 2, 1, 0, 1, 2],
    expected: 2,
  },
  {
    input: [],
    expected: 0,
  },
];

/*
 * ============================================================
 * TEST RUNNER
 * ============================================================
 */

function runTests() {
  console.log("\n==============================================");
  console.log("BEST TIME TO BUY AND SELL STOCK - TEST RESULTS");
  console.log("==============================================");

  testCases.forEach((test, index) => {
    const { input, expected } = test;

    const bruteResult = maxProfitBruteForce(input);
    const greedyResult = maxProfitGreedy(input);
    const dpResult = maxProfitDP(input);

    console.log(`\nTest Case ${index + 1}`);
    console.log("Input:     ", JSON.stringify(input));
    console.log("Expected:  ", expected);
    console.log("Brute:     ", bruteResult);
    console.log("Greedy:    ", greedyResult);
    console.log("DP:        ", dpResult);

    const passed =
      bruteResult === expected &&
      greedyResult === expected &&
      dpResult === expected;

    console.log("Status:    ", passed ? "PASSED" : "FAILED");
  });

  console.log("\n==============================================");
}

runTests();
