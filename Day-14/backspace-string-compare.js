/*
 * Problem: Backspace String Compare
 * LeetCode: 844
 *
 * Given two strings s and t, return true if they are equal
 * when both are typed into empty text editors.
 *
 * '#' represents a backspace.
 */

// --------------------------------------------------
// Approach 1: Brute Force - Stack Simulation
// Time: O(n + m)
// Auxiliary Space: O(n + m)
// --------------------------------------------------

function backspaceCompareBrute(s, t) {
  function buildString(str) {
    const stack = [];

    for (const char of str) {
      if (char === "#") {
        if (stack.length > 0) {
          stack.pop();
        }
      } else {
        stack.push(char);
      }
    }

    return stack.join("");
  }

  return buildString(s) === buildString(t);
}

// --------------------------------------------------
// Approach 2: Optimized - Two Pointers
// Time: O(n + m)
// Auxiliary Space: O(1)
// --------------------------------------------------

function backspaceCompareOptimized(s, t) {
  let i = s.length - 1;
  let j = t.length - 1;

  while (i >= 0 || j >= 0) {
    let skipS = 0;
    let skipT = 0;

    // Find next valid character in s
    while (i >= 0) {
      if (s[i] === "#") {
        skipS++;
        i--;
      } else if (skipS > 0) {
        skipS--;
        i--;
      } else {
        break;
      }
    }

    // Find next valid character in t
    while (j >= 0) {
      if (t[j] === "#") {
        skipT++;
        j--;
      } else if (skipT > 0) {
        skipT--;
        j--;
      } else {
        break;
      }
    }

    // Compare valid characters
    if (i >= 0 && j >= 0 && s[i] !== t[j]) {
      return false;
    }

    // One string has remaining characters
    if (i >= 0 !== j >= 0) {
      return false;
    }

    i--;
    j--;
  }

  return true;
}

// --------------------------------------------------
// Test Cases
// --------------------------------------------------

const testCases = [
  {
    name: "Basic backspace",
    s: "ab#c",
    t: "ad#c",
    expected: true,
  },
  {
    name: "Different final strings",
    s: "a#c",
    t: "b",
    expected: false,
  },
  {
    name: "Multiple backspaces",
    s: "ab##",
    t: "c#d#",
    expected: true,
  },
  {
    name: "Backspace at beginning",
    s: "###a",
    t: "a",
    expected: true,
  },
  {
    name: "All characters removed",
    s: "a##",
    t: "#",
    expected: true,
  },
  {
    name: "Consecutive backspaces",
    s: "xy###z",
    t: "z",
    expected: true,
  },
  {
    name: "Empty strings",
    s: "",
    t: "",
    expected: true,
  },
  {
    name: "One empty string",
    s: "",
    t: "a",
    expected: false,
  },
  {
    name: "No backspaces",
    s: "abc",
    t: "abc",
    expected: true,
  },
  {
    name: "Different lengths",
    s: "a##c",
    t: "#a#c",
    expected: true,
  },
];

// --------------------------------------------------
// Test Runner
// --------------------------------------------------

function runTests() {
  const results = testCases.map((test) => {
    const brute = backspaceCompareBrute(test.s, test.t);
    const optimized = backspaceCompareOptimized(test.s, test.t);

    const passed = brute === test.expected && optimized === test.expected;

    return {
      Test: test.name,
      Expected: test.expected,
      Brute: brute,
      Optimized: optimized,
      Status: passed ? "Passed" : "Failed",
    };
  });

  console.table(results);

  const passed = results.filter((result) => result.Status === "Passed").length;

  console.log(
    `Total: ${results.length} | Passed: ${passed} | Failed: ${results.length - passed}`,
  );
}

runTests();
