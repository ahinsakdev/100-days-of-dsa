/*
 * Day-27 | Problem 2: Valid Anagram
 * Platform: LeetCode
 * Language: JavaScript
 *
 * Brute Force:
 * Time: O(n log n)
 * Auxiliary Space: O(n)
 *
 * Optimized:
 * Time: O(n)
 * Auxiliary Space: O(k)
 * k = number of distinct characters
 */

// --------------------------------------------------
// Approach 1: Brute Force
// Sorting
// --------------------------------------------------

function isAnagramBrute(s, t) {
  if (s.length !== t.length) return false;

  const sortedS = s.split("").sort().join("");
  const sortedT = t.split("").sort().join("");

  return sortedS === sortedT;
}

// --------------------------------------------------
// Approach 2: Optimized
// Hash Map / Frequency Counting
// --------------------------------------------------

function isAnagramOptimized(s, t) {
  if (s.length !== t.length) return false;

  const frequency = new Map();

  for (const char of s) {
    frequency.set(char, (frequency.get(char) || 0) + 1);
  }

  for (const char of t) {
    if (!frequency.has(char)) return false;

    frequency.set(char, frequency.get(char) - 1);

    if (frequency.get(char) === 0) {
      frequency.delete(char);
    }
  }

  return frequency.size === 0;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  { s: "anagram", t: "nagaram", expected: true },
  { s: "rat", t: "car", expected: false },
  { s: "", t: "", expected: true },
  { s: "a", t: "a", expected: true },
  { s: "a", t: "b", expected: false },
  { s: "ab", t: "ba", expected: true },
  { s: "aacc", t: "ccac", expected: false },
  { s: "listen", t: "silent", expected: true },
  { s: "hello", t: "bello", expected: false },
  { s: "12345", t: "54321", expected: true },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map(({ s, t, expected }, index) => {
    const brute = isAnagramBrute(s, t);
    const optimized = isAnagramOptimized(s, t);

    return {
      Test: index + 1,
      Input: `${JSON.stringify(s)}, ${JSON.stringify(t)}`,
      Expected: expected,
      Brute: brute === expected ? "PASS" : "FAIL",
      Optimized: optimized === expected ? "PASS" : "FAIL",
    };
  });

  console.table(results);

  const brutePassed = results.filter((r) => r.Brute === "PASS").length;
  const optimizedPassed = results.filter((r) => r.Optimized === "PASS").length;

  console.log(`Brute Force: ${brutePassed}/10`);
  console.log(`Optimized: ${optimizedPassed}/10`);
  console.log(`Total: ${brutePassed + optimizedPassed}/20`);
}

runTests();
