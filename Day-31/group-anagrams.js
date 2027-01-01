/**
 * Day 31 - Problem 1: Group Anagrams
 * LeetCode 49
 */

// ==========================================
// Approach 1: Brute Force
// ==========================================

function areAnagrams(str1, str2) {
  if (str1.length !== str2.length) return false;

  const frequency = {};

  for (const char of str1) {
    frequency[char] = (frequency[char] || 0) + 1;
  }

  for (const char of str2) {
    if (!frequency[char]) return false;

    frequency[char]--;

    if (frequency[char] === 0) {
      delete frequency[char];
    }
  }

  return Object.keys(frequency).length === 0;
}

function groupAnagramsBrute(strs) {
  const visited = new Array(strs.length).fill(false);
  const result = [];

  for (let i = 0; i < strs.length; i++) {
    if (visited[i]) continue;

    const group = [strs[i]];
    visited[i] = true;

    for (let j = i + 1; j < strs.length; j++) {
      if (visited[j]) continue;

      if (areAnagrams(strs[i], strs[j])) {
        group.push(strs[j]);
        visited[j] = true;
      }
    }

    result.push(group);
  }

  return result;
}

// ==========================================
// Approach 2: Optimized - Hash Map + Sorting
// ==========================================

function groupAnagramsOptimized(strs) {
  const groups = new Map();

  for (const str of strs) {
    const key = str.split("").sort().join("");

    if (!groups.has(key)) {
      groups.set(key, []);
    }

    groups.get(key).push(str);
  }

  return Array.from(groups.values());
}

// ==========================================
// Test Runner
// ==========================================

function normalizeGroups(groups) {
  return groups
    .map((group) => [...group].sort())
    .sort((a, b) => a.join("|").localeCompare(b.join("|")));
}

function runTests() {
  const testCases = [
    {
      input: ["eat", "tea", "tan", "ate", "nat", "bat"],
      expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
    },
    {
      input: [""],
      expected: [[""]],
    },
    {
      input: ["a"],
      expected: [["a"]],
    },
    {
      input: ["abc", "bca", "cab"],
      expected: [["abc", "bca", "cab"]],
    },
    {
      input: ["abc", "xyz", "def"],
      expected: [["abc"], ["xyz"], ["def"]],
    },
    {
      input: ["", "", "a", "a"],
      expected: [
        ["", ""],
        ["a", "a"],
      ],
    },
    {
      input: ["listen", "silent", "enlist", "hello"],
      expected: [["listen", "silent", "enlist"], ["hello"]],
    },
    {
      input: ["aabb", "bbaa", "abab", "ab", "ba"],
      expected: [
        ["aabb", "bbaa", "abab"],
        ["ab", "ba"],
      ],
    },
    {
      input: ["abc", "bca", "xyz", "cab", "zyx"],
      expected: [
        ["abc", "bca", "cab"],
        ["xyz", "zyx"],
      ],
    },
    {
      input: [],
      expected: [],
    },
  ];

  const approaches = [
    {
      name: "Brute Force",
      fn: groupAnagramsBrute,
    },
    {
      name: "Optimized",
      fn: groupAnagramsOptimized,
    },
  ];

  for (const approach of approaches) {
    let passed = 0;

    console.log(`\n========== ${approach.name} ==========`);

    testCases.forEach((test, index) => {
      const actual = approach.fn(test.input);

      const isPassed =
        JSON.stringify(normalizeGroups(actual)) ===
        JSON.stringify(normalizeGroups(test.expected));

      if (isPassed) passed++;

      console.log({
        Test: index + 1,
        Input: test.input,
        Expected: test.expected,
        Actual: actual,
        Status: isPassed ? "PASS" : "FAIL",
      });
    });

    console.log(`\n${approach.name}: ${passed}/${testCases.length} passed`);
  }
}

runTests();
