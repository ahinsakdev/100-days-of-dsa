// ============================================
// Problem: Longest Palindromic Substring
// ============================================

// Approach 1: Brute Force — O(n³)
function longestPalindromeBrute(s) {
  let longest = "";

  for (let i = 0; i < s.length; i++) {
    for (let j = i; j < s.length; j++) {
      const substring = s.slice(i, j + 1);

      if (substring.length > longest.length && isPalindrome(substring)) {
        longest = substring;
      }
    }
  }

  return longest;
}

function isPalindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

// Approach 2: Expand Around Center — O(n²)
function longestPalindromeOptimized(s) {
  let longest = "";

  for (let i = 0; i < s.length; i++) {
    const odd = expandAroundCenter(s, i, i);
    const even = expandAroundCenter(s, i, i + 1);

    if (odd.length > longest.length) {
      longest = odd;
    }

    if (even.length > longest.length) {
      longest = even;
    }
  }

  return longest;
}

function expandAroundCenter(s, left, right) {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left--;
    right++;
  }

  return s.slice(left + 1, right);
}

// ============================================
// Test Cases
// ============================================

const testCases = [
  { input: "babad", expected: ["bab", "aba"] },
  { input: "cbbd", expected: ["bb"] },
  { input: "a", expected: ["a"] },
  { input: "ac", expected: ["a", "c"] },
  { input: "racecar", expected: ["racecar"] },
  { input: "abba", expected: ["abba"] },
  { input: "aaaa", expected: ["aaaa"] },
  { input: "abcba", expected: ["abcba"] },
  { input: "abccba", expected: ["abccba"] },
  { input: "abcd", expected: ["a", "b", "c", "d"] },
];

function runTests(name, solution) {
  console.log(`\n${name}`);
  console.log("====================================");

  let passed = 0;

  testCases.forEach(({ input, expected }, index) => {
    const actual = solution(input);
    const success = expected.includes(actual);

    if (success) passed++;

    console.log({
      test: index + 1,
      input,
      actual,
      expected,
      result: success ? "PASS" : "FAIL",
    });
  });

  console.log(`\nPassed: ${passed}/${testCases.length}`);
}

runTests("Brute Force", longestPalindromeBrute);
runTests("Optimized", longestPalindromeOptimized);
