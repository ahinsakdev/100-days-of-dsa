/*
 * Day-28 | Problem 1: Longest Palindrome
 * Platform: LeetCode
 * Difficulty: Easy
 *
 * Problem:
 * Given a string s, return the length of the longest palindrome
 * that can be built using the characters from s.
 */

// --------------------------------------------------
// Approach 1: Brute Force — Frequency Counting
// Time Complexity: O(n)
// Auxiliary Space: O(k)
// --------------------------------------------------

function longestPalindromeBrute(s) {
  const frequency = {};

  // Count occurrences of each character
  for (const char of s) {
    frequency[char] = (frequency[char] || 0) + 1;
  }

  let length = 0;
  let hasOddFrequency = false;

  // Use the largest even frequency of every character
  for (const count of Object.values(frequency)) {
    length += Math.floor(count / 2) * 2;

    if (count % 2 !== 0) {
      hasOddFrequency = true;
    }
  }

  // One odd-frequency character can be placed in the center
  return length + (hasOddFrequency ? 1 : 0);
}

// --------------------------------------------------
// Approach 2: Optimized — Set (Parity Tracking)
// Time Complexity: O(n)
// Auxiliary Space: O(k)
// --------------------------------------------------

function longestPalindrome(s) {
  const oddCharacters = new Set();

  for (const char of s) {
    if (oddCharacters.has(char)) {
      oddCharacters.delete(char);
    } else {
      oddCharacters.add(char);
    }
  }

  return s.length - oddCharacters.size + (oddCharacters.size > 0 ? 1 : 0);
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    input: "abccccdd",
    expected: 7,
  },
  {
    input: "a",
    expected: 1,
  },
  {
    input: "bb",
    expected: 2,
  },
  {
    input: "abc",
    expected: 1,
  },
  {
    input: "",
    expected: 0,
  },
  {
    input: "Aa",
    expected: 1,
  },
  {
    input: "ccc",
    expected: 3,
  },
  {
    input: "bananas",
    expected: 5,
  },
  {
    input: "abccccddaa",
    expected: 9,
  },
  {
    input: "aaaaabbbb",
    expected: 9,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map((test, index) => {
    const bruteResult = longestPalindromeBrute(test.input);
    const optimizedResult = longestPalindrome(test.input);

    return {
      Test: index + 1,
      Input: JSON.stringify(test.input),
      Expected: test.expected,
      Brute: bruteResult,
      Optimized: optimizedResult,
      Passed:
        bruteResult === test.expected && optimizedResult === test.expected,
    };
  });

  console.table(results);

  const passed = results.filter((test) => test.Passed).length;

  console.log(`Passed: ${passed}/${testCases.length}`);
  console.log(`Failed: ${testCases.length - passed}/${testCases.length}`);
}

runTests();
