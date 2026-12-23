/*
 * Day 22 - Problem 2: LRU Cache
 * LeetCode 146
 *
 * Approach 1: Brute Force (Map + Array)
 * Time: O(n) per operation
 * Space: O(capacity)
 *
 * Approach 2: Optimized (Map + Doubly Linked List)
 * Time: O(1) average per operation
 * Space: O(capacity)
 */

// ==========================================
// APPROACH 1: BRUTE FORCE
// ==========================================

class LRUCacheBrute {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();

    // Oldest key at index 0.
    // Most recently used key at the end.
    this.order = [];
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const value = this.cache.get(key);

    // Move the accessed key to the end.
    const index = this.order.indexOf(key);
    this.order.splice(index, 1);
    this.order.push(key);

    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.set(key, value);

      // Mark existing key as recently used.
      const index = this.order.indexOf(key);
      this.order.splice(index, 1);
      this.order.push(key);

      return;
    }

    this.cache.set(key, value);
    this.order.push(key);

    // Remove least recently used key.
    if (this.cache.size > this.capacity) {
      const oldestKey = this.order.shift();
      this.cache.delete(oldestKey);
    }
  }
}

// ==========================================
// APPROACH 2: OPTIMIZED
// MAP + DOUBLY LINKED LIST
// ==========================================

class DoublyListNode {
  constructor(key = null, value = null) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCacheOptimized {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();

    // Dummy nodes simplify insertion and removal.
    this.head = new DoublyListNode();
    this.tail = new DoublyListNode();

    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // Remove a node from its current position.
  removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  // Insert a node immediately after head.
  addToFront(node) {
    node.next = this.head.next;
    node.prev = this.head;

    this.head.next.prev = node;
    this.head.next = node;
  }

  // Move an existing node to the front.
  moveToFront(node) {
    this.removeNode(node);
    this.addToFront(node);
  }

  // Remove and return the least recently used node.
  removeLRU() {
    const node = this.tail.prev;

    this.removeNode(node);

    return node;
  }

  get(key) {
    if (!this.cache.has(key)) {
      return -1;
    }

    const node = this.cache.get(key);

    // Accessed node becomes most recently used.
    this.moveToFront(node);

    return node.value;
  }

  put(key, value) {
    // If key already exists, update its value.
    if (this.cache.has(key)) {
      const node = this.cache.get(key);

      node.value = value;
      this.moveToFront(node);

      return;
    }

    // Create a new node.
    const newNode = new DoublyListNode(key, value);

    this.cache.set(key, newNode);
    this.addToFront(newNode);

    // Remove LRU node if capacity is exceeded.
    if (this.cache.size > this.capacity) {
      const removedNode = this.removeLRU();

      this.cache.delete(removedNode.key);
    }
  }
}

// ==========================================
// TEST CASES
// ==========================================

const testCases = [
  {
    name: "LeetCode Example",
    capacity: 2,
    operations: [
      ["put", 1, 1],
      ["put", 2, 2],
      ["get", 1],
      ["put", 3, 3],
      ["get", 2],
      ["put", 4, 4],
      ["get", 1],
      ["get", 3],
      ["get", 4],
    ],
    expected: [null, null, 1, null, -1, null, -1, 3, 4],
  },
  {
    name: "Capacity One",
    capacity: 1,
    operations: [
      ["put", 1, 10],
      ["get", 1],
      ["put", 2, 20],
      ["get", 1],
      ["get", 2],
    ],
    expected: [null, 10, null, -1, 20],
  },
  {
    name: "Update Existing Key",
    capacity: 2,
    operations: [
      ["put", 1, 10],
      ["put", 1, 20],
      ["get", 1],
    ],
    expected: [null, null, 20],
  },
  {
    name: "Get Missing Key",
    capacity: 2,
    operations: [
      ["get", 5],
      ["put", 1, 10],
      ["get", 5],
    ],
    expected: [-1, null, -1],
  },
  {
    name: "Access Changes Eviction Order",
    capacity: 2,
    operations: [
      ["put", 1, 10],
      ["put", 2, 20],
      ["get", 1],
      ["put", 3, 30],
      ["get", 2],
      ["get", 1],
      ["get", 3],
    ],
    expected: [null, null, 10, null, -1, 10, 30],
  },
  {
    name: "Multiple Evictions",
    capacity: 2,
    operations: [
      ["put", 1, 10],
      ["put", 2, 20],
      ["put", 3, 30],
      ["put", 4, 40],
      ["get", 1],
      ["get", 2],
      ["get", 3],
      ["get", 4],
    ],
    expected: [null, null, null, null, -1, -1, 30, 40],
  },
  {
    name: "Update Changes Recent Usage",
    capacity: 2,
    operations: [
      ["put", 1, 10],
      ["put", 2, 20],
      ["put", 1, 100],
      ["put", 3, 30],
      ["get", 1],
      ["get", 2],
    ],
    expected: [null, null, null, null, 100, -1],
  },
  {
    name: "Repeated Access",
    capacity: 3,
    operations: [
      ["put", 1, 10],
      ["put", 2, 20],
      ["put", 3, 30],
      ["get", 1],
      ["get", 1],
      ["put", 4, 40],
      ["get", 1],
      ["get", 2],
    ],
    expected: [null, null, null, 10, 10, null, 10, -1],
  },
  {
    name: "Negative Keys and Values",
    capacity: 2,
    operations: [
      ["put", -1, -10],
      ["put", -2, -20],
      ["get", -1],
      ["put", -3, -30],
      ["get", -2],
      ["get", -3],
    ],
    expected: [null, null, -10, null, -1, -30],
  },
  {
    name: "Zero Capacity",
    capacity: 0,
    operations: [
      ["put", 1, 10],
      ["get", 1],
    ],
    expected: [null, -1],
  },
];

// ==========================================
// TEST RUNNER
// ==========================================

function executeOperations(CacheClass, testCase) {
  const cache = new CacheClass(testCase.capacity);

  return testCase.operations.map((operation) => {
    const [type, key, value] = operation;

    if (type === "put") {
      cache.put(key, value);
      return null;
    }

    return cache.get(key);
  });
}

function runTests() {
  const results = [];

  let brutePassed = 0;
  let optimizedPassed = 0;

  for (const testCase of testCases) {
    const bruteResult = executeOperations(LRUCacheBrute, testCase);

    const optimizedResult = executeOperations(LRUCacheOptimized, testCase);

    const brutePass =
      JSON.stringify(bruteResult) === JSON.stringify(testCase.expected);

    const optimizedPass =
      JSON.stringify(optimizedResult) === JSON.stringify(testCase.expected);

    if (brutePass) brutePassed++;
    if (optimizedPass) optimizedPassed++;

    results.push({
      Test: testCase.name,
      Expected: JSON.stringify(testCase.expected),
      Brute: brutePass ? "PASS" : "FAIL",
      Optimized: optimizedPass ? "PASS" : "FAIL",
    });
  }

  console.table(results);

  console.log("\n========== TEST SUMMARY ==========");
  console.log(`Brute Force: ${brutePassed}/${testCases.length}`);
  console.log(`Optimized:   ${optimizedPassed}/${testCases.length}`);
  console.log(
    `Total:       ${brutePassed + optimizedPassed}/${
      testCases.length * 2
    } checks passed`,
  );
}

runTests();
