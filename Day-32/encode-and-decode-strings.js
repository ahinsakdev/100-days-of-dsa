/*
 * Problem: Encode and Decode Strings
 * LeetCode: 271
 */

// ------------------------------------
// 1. Brute Force — JSON Serialization
// ------------------------------------

function encodeBrute(strs) {
  return JSON.stringify(strs);
}

function decodeBrute(str) {
  return JSON.parse(str);
}

// ------------------------------------
// 2. Optimized — Length Prefix Encoding
// ------------------------------------

function encodeOptimized(strs) {
  let encoded = "";

  for (const str of strs) {
    encoded += `${str.length}#${str}`;
  }

  return encoded;
}

function decodeOptimized(str) {
  const result = [];
  let i = 0;

  while (i < str.length) {
    let delimiterIndex = i;

    // Find the separator after the length.
    while (str[delimiterIndex] !== "#") {
      delimiterIndex++;
    }

    // Read the length.
    const length = Number(str.slice(i, delimiterIndex));

    // Move to the beginning of the actual string.
    const start = delimiterIndex + 1;

    // Extract exactly the specified number of characters.
    const word = str.slice(start, start + length);

    result.push(word);

    // Move to the next encoded string.
    i = start + length;
  }

  return result;
}

// ------------------------------------
// Test Cases
// ------------------------------------

const testCases = [
  { input: ["hello", "world"] },
  { input: [""] },
  { input: [] },
  { input: ["hello", ""] },
  { input: ["#", "##", "###"] },
  { input: ["123", "456", "789"] },
  { input: ["hello#world", "javascript"] },
  { input: ["a", "b", "c", "d"] },
  { input: ["", "", ""] },
  { input: ["The quick brown fox", "jumps over", "the lazy dog"] },
];

function runTests(name, encode, decode) {
  console.log(`\n========== ${name} ==========`);

  const results = testCases.map((test, index) => {
    const encoded = encode(test.input);
    const decoded = decode(encoded);

    const passed = JSON.stringify(decoded) === JSON.stringify(test.input);

    return {
      Test: index + 1,
      Input: test.input,
      Encoded: encoded,
      Decoded: decoded,
      Status: passed ? "PASS" : "FAIL",
    };
  });

  console.table(results);

  const passed = results.filter((result) => result.Status === "PASS").length;

  console.log(`Passed: ${passed}/${testCases.length}`);
}

runTests("Brute Force — JSON", encodeBrute, decodeBrute);

runTests("Optimized — Length Prefix", encodeOptimized, decodeOptimized);
