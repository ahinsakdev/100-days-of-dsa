// ============================================
// Problem: Find All Anagrams in a String
// ============================================

// Approach 1: Brute Force — Sorting
// Time: O(n * m log m)
// Auxiliary Space: O(m)

function findAnagramsBrute(s, p) {
  const result = [];

  if (p.length > s.length) {
    return result;
  }

  const sortedPattern = p.split("").sort().join("");

  for (let i = 0; i <= s.length - p.length; i++) {
    const substring = s.slice(i, i + p.length);
    const sortedSubstring = substring.split("").sort().join("");

    if (sortedSubstring === sortedPattern) {
      result.push(i);
    }
  }

  return result;
}

// Approach 2: Optimized — Sliding Window
// Time: O(n)
// Auxiliary Space: O(1)

function findAnagramsOptimized(s, p) {
  const result = [];

  const n = s.length;
  const m = p.length;

  if (m > n) {
    return result;
  }

  const patternCount = new Array(26).fill(0);
  const windowCount = new Array(26).fill(0);

  const getIndex = (char) => char.charCodeAt(0) - 97;

  for (let i = 0; i < m; i++) {
    patternCount[getIndex(p[i])]++;
    windowCount[getIndex(s[i])]++;
  }

  const isAnagram = () =>
    patternCount.every((count, i) => count === windowCount[i]);

  if (isAnagram()) {
    result.push(0);
  }

  for (let right = m; right < n; right++) {
    const left = right - m;

    windowCount[getIndex(s[left])]--;
    windowCount[getIndex(s[right])]++;

    if (isAnagram()) {
      result.push(left + 1);
    }
  }

  return result;
}

// ============================================
// Test Cases
// ============================================

const testCases = [
  { s: "cbaebabacd", p: "abc", expected: [0, 6] },
  { s: "abab", p: "ab", expected: [0, 1, 2] },
  { s: "baa", p: "aa", expected: [1] },
  { s: "a", p: "a", expected: [0] },
  { s: "a", p: "ab", expected: [] },
  { s: "abc", p: "abcd", expected: [] },
  { s: "aaaa", p: "aa", expected: [0, 1, 2] },
  { s: "abcdef", p: "xyz", expected: [] },
  { s: "abababab", p: "aab", expected: [0, 2, 4] },
  { s: "baaebab", p: "aab", expected: [0] },
];

function arraysEqual(a, b) {
  return a.length === b.length && a.every((value, index) => value === b[index]);
}

function runTests(name, solution) {
  console.log(`\n${name}`);
  console.log("====================================");

  let passed = 0;

  testCases.forEach(({ s, p, expected }, index) => {
    const actual = solution(s, p);
    const success = arraysEqual(actual, expected);

    if (success) passed++;

    console.log({
      test: index + 1,
      s,
      p,
      actual,
      expected,
      result: success ? "PASS" : "FAIL",
    });
  });

  console.log(`\nPassed: ${passed}/${testCases.length}`);
}

runTests("Brute Force", findAnagramsBrute);
runTests("Optimized", findAnagramsOptimized);
