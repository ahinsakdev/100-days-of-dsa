/*
 * Day-28 | Problem 2: Longest Common Prefix
 * Platform: LeetCode
 * Difficulty: Easy
 *
 * Problem:
 * Given an array of strings, find the longest common prefix
 * shared by all strings.
 */

// --------------------------------------------------
// Approach 1: Brute Force — Horizontal Scanning
// Time Complexity: O(S)
// Auxiliary Space: O(1)
// --------------------------------------------------

function longestCommonPrefixBrute(strs) {
  if (strs.length === 0) return "";

  let prefix = strs[0];

  // Compare the current prefix with every string
  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);

      if (prefix === "") {
        return "";
      }
    }
  }

  return prefix;
}

// --------------------------------------------------
// Approach 2: Optimized — Vertical Scanning
// Time Complexity: O(S)
// Auxiliary Space: O(1)
// --------------------------------------------------

function longestCommonPrefix(strs) {
  if (strs.length === 0) return "";

  // Use the first string as the reference
  for (let i = 0; i < strs[0].length; i++) {
    const char = strs[0][i];

    // Compare the same character position across all strings
    for (let j = 1; j < strs.length; j++) {
      // Stop if a string ends or characters do not match
      if (i >= strs[j].length || strs[j][i] !== char) {
        return strs[0].slice(0, i);
      }
    }
  }

  return strs[0];
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    input: ["flower", "flow", "flight"],
    expected: "fl",
  },
  {
    input: ["dog", "racecar", "car"],
    expected: "",
  },
  {
    input: ["interspecies", "interstellar", "interstate"],
    expected: "inters",
  },
  {
    input: ["throne", "throne"],
    expected: "throne",
  },
  {
    input: [""],
    expected: "",
  },
  {
    input: ["a"],
    expected: "a",
  },
  {
    input: ["ab", "a"],
    expected: "a",
  },
  {
    input: ["", "b"],
    expected: "",
  },
  {
    input: ["prefix", "preach", "prevent"],
    expected: "pre",
  },
  {
    input: ["same", "same", "same"],
    expected: "same",
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map((test, index) => {
    const bruteResult = longestCommonPrefixBrute(test.input);
    const optimizedResult = longestCommonPrefix(test.input);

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
