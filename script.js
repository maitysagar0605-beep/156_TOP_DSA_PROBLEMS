// Canonical Top 155 FAANG LeetCode Dataset & Interactive Workspace Logic
const coreProblems = [
    {
        id: 1, lc: 1, title: "Two Sum", slug: "two-sum",
        difficulty: "Easy", pattern: "Arrays & Hashing",
        companies: ["Google", "Amazon", "Meta", "Apple", "Microsoft"],
        time: "O(n)", space: "O(n)", isVerified: true,
        statement: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. Assume exactly one valid solution exists and you may not use the same element twice.",
        example: "Input: nums = [2,7,11,15], target = 9  |  Output: [0,1]",
        intuition: "Maintain a single-pass hash map mapping each visited value to its index. For each element x, check if (target - x) already exists in O(1) expected time.",
        cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < (int)nums.size(); ++i) {
            int need = target - nums[i];
            if (seen.count(need)) return {seen[need], i};
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
        py: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            diff = target - num
            if diff in seen:
                return [seen[diff], i]
            seen[num] = i
        return []`,
        js: `function twoSum(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (seen.has(diff)) return [seen.get(diff), i];
        seen.set(nums[i], i);
    }
    return [];
}`
    },
    {
        id: 2, lc: 42, title: "Trapping Rain Water", slug: "trapping-rain-water",
        difficulty: "Hard", pattern: "Two Pointers",
        companies: ["Google", "Amazon", "Meta", "Bloomberg", "Goldman Sachs"],
        time: "O(n)", space: "O(1)", isVerified: true,
        statement: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
        example: "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]  |  Output: 6",
        intuition: "Use converging left and right pointers tracking leftMax and rightMax. Always advance the side with the smaller boundary height because water trapped at that index is strictly bounded by the smaller max.",
        cpp: `class Solution {
public:
    int trap(vector<int>& height) {
        int l = 0, r = (int)height.size() - 1;
        int leftMax = 0, rightMax = 0, water = 0;
        while (l < r) {
            if (height[l] < height[r]) {
                leftMax = max(leftMax, height[l]);
                water += leftMax - height[l++];
            } else {
                rightMax = max(rightMax, height[r]);
                water += rightMax - height[r--];
            }
        }
        return water;
    }
};`,
        py: `class Solution:
    def trap(self, height: list[int]) -> int:
        l, r = 0, len(height) - 1
        left_max = right_max = water = 0
        while l < r:
            if height[l] < height[r]:
                left_max = max(left_max, height[l])
                water += left_max - height[l]
                l += 1
            else:
                right_max = max(right_max, height[r])
                water += right_max - height[r]
                r -= 1
        return water`,
        js: `function trap(height) {
    let l = 0, r = height.length - 1;
    let leftMax = 0, rightMax = 0, water = 0;
    while (l < r) {
        if (height[l] < height[r]) {
            leftMax = Math.max(leftMax, height[l]);
            water += leftMax - height[l++];
        } else {
            rightMax = Math.max(rightMax, height[r]);
            water += rightMax - height[r--];
        }
    }
    return water;
}`
    },
    {
        id: 3, lc: 76, title: "Minimum Window Substring", slug: "minimum-window-substring",
        difficulty: "Hard", pattern: "Sliding Window",
        companies: ["Meta", "Google", "Amazon", "Uber", "Airbnb"],
        time: "O(|s| + |t|)", space: "O(1) [128 ASCII]", isVerified: true,
        statement: "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window.",
        example: "Input: s = \"ADOBECODEBANC\", t = \"ABC\"  |  Output: \"BANC\"",
        intuition: "Expand right pointer until all required character frequencies are satisfied (formed == required), then greedily contract left pointer to record the shortest valid window.",
        cpp: `class Solution {
public:
    string minWindow(string s, string t) {
        vector<int> need(128, 0);
        for (char c : t) need[c]++;
        int missing = t.size(), l = 0, bestStart = 0, bestLen = INT_MAX;
        for (int r = 0; r < (int)s.size(); ++r) {
            if (need[s[r]]-- > 0) missing--;
            while (missing == 0) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
                if (++need[s[l++]] > 0) missing++;
            }
        }
        return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
    }
};`,
        py: `from collections import Counter

class Solution:
    def minWindow(self, s: str, t: str) -> str:
        need = Counter(t)
        missing = len(t)
        l = start = 0
        best_len = float("inf")
        for r, ch in enumerate(s):
            if need[ch] > 0:
                missing -= 1
            need[ch] -= 1
            while missing == 0:
                if r - l + 1 < best_len:
                    best_len = r - l + 1
                    start = l
                need[s[l]] += 1
                if need[s[l]] > 0:
                    missing += 1
                l += 1
        return "" if best_len == float("inf") else s[start:start + best_len]`,
        js: `function minWindow(s, t) {
    const need = new Int32Array(128);
    for (let i = 0; i < t.length; i++) need[t.charCodeAt(i)]++;
    let missing = t.length, l = 0, bestStart = 0, bestLen = Infinity;
    for (let r = 0; r < s.length; r++) {
        if (need[s.charCodeAt(r)]-- > 0) missing--;
        while (missing === 0) {
            if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
            if (++need[s.charCodeAt(l++)] > 0) missing++;
        }
    }
    return bestLen === Infinity ? "" : s.slice(bestStart, bestStart + bestLen);
}`
    },
    {
        id: 4, lc: 146, title: "LRU Cache", slug: "lru-cache",
        difficulty: "Medium", pattern: "Linked Lists",
        companies: ["Meta", "Amazon", "Google", "Netflix", "Microsoft"],
        time: "O(1) get & put", space: "O(capacity)", isVerified: true,
        statement: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache supporting O(1) get(key) and put(key, value) operations.",
        example: "LRUCache(2) -> put(1,1), put(2,2), get(1)=>1, put(3,3) [evicts 2]",
        intuition: "Combine a hash map (key -> node iterator) with a doubly linked list ordered by recency. Accessing or updating moves the node to the front in O(1); overflow evicts the tail.",
        cpp: `class LRUCache {
    int cap;
    list<pair<int, int>> dll;
    unordered_map<int, list<pair<int, int>>::iterator> mp;
public:
    LRUCache(int capacity) : cap(capacity) {}
    int get(int key) {
        auto it = mp.find(key);
        if (it == mp.end()) return -1;
        dll.splice(dll.begin(), dll, it->second);
        return it->second->second;
    }
    void put(int key, int value) {
        auto it = mp.find(key);
        if (it != mp.end()) {
            it->second->second = value;
            dll.splice(dll.begin(), dll, it->second);
            return;
        }
        if ((int)dll.size() == cap) {
            mp.erase(dll.back().first);
            dll.pop_back();
        }
        dll.emplace_front(key, value);
        mp[key] = dll.begin();
    }
};`,
        py: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.cache = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.cap:
            self.cache.popitem(last=False)`,
        js: `class LRUCache {
    constructor(capacity) {
        this.cap = capacity;
        this.map = new Map();
    }
    get(key) {
        if (!this.map.has(key)) return -1;
        const val = this.map.get(key);
        this.map.delete(key);
        this.map.set(key, val);
        return val;
    }
    put(key, value) {
        if (this.map.has(key)) this.map.delete(key);
        this.map.set(key, value);
        if (this.map.size > this.cap) {
            const oldestKey = this.map.keys().next().value;
            this.map.delete(oldestKey);
        }
    }
}`
    },
    {
        id: 5, lc: 207, title: "Course Schedule", slug: "course-schedule",
        difficulty: "Medium", pattern: "Graphs",
        companies: ["Amazon", "Google", "Meta", "Microsoft", "Apple"],
        time: "O(V + E)", space: "O(V + E)", isVerified: true,
        statement: "There are numCourses courses labeled 0 to numCourses - 1. Given prerequisites[i] = [ai, bi], return true if you can finish all courses (i.e. the dependency graph is a DAG).",
        example: "Input: numCourses = 2, prerequisites = [[1,0]]  |  Output: true",
        intuition: "Run Kahn's BFS topological sort using in-degree counts. Enqueue all zero in-degree vertices; if visited count equals numCourses, no cycle exists.",
        cpp: `class Solution {
public:
    bool canFinish(int n, vector<vector<int>>& prereq) {
        vector<vector<int>> adj(n);
        vector<int> indeg(n, 0);
        for (auto& e : prereq) { adj[e[1]].push_back(e[0]); indeg[e[0]]++; }
        queue<int> q;
        for (int i = 0; i < n; ++i) if (indeg[i] == 0) q.push(i);
        int taken = 0;
        while (!q.empty()) {
            int u = q.front(); q.pop(); taken++;
            for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
        }
        return taken == n;
    }
};`,
        py: `from collections import deque

class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        adj = [[] for _ in range(numCourses)]
        indeg = [0] * numCourses
        for nxt, pre in prerequisites:
            adj[pre].append(nxt)
            indeg[nxt] += 1
        q = deque(i for i, d in enumerate(indeg) if d == 0)
        taken = 0
        while q:
            u = q.popleft()
            taken += 1
            for v in adj[u]:
                indeg[v] -= 1
                if indeg[v] == 0:
                    q.append(v)
        return taken == numCourses`,
        js: `function canFinish(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []);
    const indeg = new Int32Array(numCourses);
    for (const [nxt, pre] of prerequisites) {
        adj[pre].push(nxt);
        indeg[nxt]++;
    }
    const q = [];
    for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
    let head = 0, taken = 0;
    while (head < q.length) {
        const u = q[head++];
        taken++;
        for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
    }
    return taken === numCourses;
}`
    },
    {
        id: 6, lc: 72, title: "Edit Distance", slug: "edit-distance",
        difficulty: "Medium", pattern: "2D Dynamic Programming",
        companies: ["Google", "Meta", "Amazon", "LinkedIn", "Microsoft"],
        time: "O(m * n)", space: "O(n)", isVerified: true,
        statement: "Given two strings word1 and word2, return the minimum number of operations (insert, delete, or replace a character) required to convert word1 to word2.",
        example: "Input: word1 = \"horse\", word2 = \"ros\"  |  Output: 3",
        intuition: "Space-optimized 1D rolling DP over word2 prefixes. When characters match, inherit diagonal dp[j-1]; otherwise take 1 + min(insert, delete, replace).",
        cpp: `class Solution {
public:
    int minDistance(string w1, string w2) {
        int m = w1.size(), n = w2.size();
        vector<int> dp(n + 1);
        iota(dp.begin(), dp.end(), 0);
        for (int i = 1; i <= m; ++i) {
            int prevDiag = dp[0];
            dp[0] = i;
            for (int j = 1; j <= n; ++j) {
                int temp = dp[j];
                dp[j] = (w1[i - 1] == w2[j - 1])
                    ? prevDiag
                    : 1 + min({prevDiag, dp[j], dp[j - 1]});
                prevDiag = temp;
            }
        }
        return dp[n];
    }
};`,
        py: `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        dp = list(range(n + 1))
        for i in range(1, m + 1):
            prev_diag = dp[0]
            dp[0] = i
            for j in range(1, n + 1):
                temp = dp[j]
                if word1[i - 1] == word2[j - 1]:
                    dp[j] = prev_diag
                else:
                    dp[j] = 1 + min(prev_diag, dp[j], dp[j - 1])
                prev_diag = temp
        return dp[n]`,
        js: `function minDistance(w1, w2) {
    const m = w1.length, n = w2.length;
    const dp = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
        let prevDiag = dp[0];
        dp[0] = i;
        for (let j = 1; j <= n; j++) {
            const temp = dp[j];
            dp[j] = w1[i - 1] === w2[j - 1]
                ? prevDiag
                : 1 + Math.min(prevDiag, dp[j], dp[j - 1]);
            prevDiag = temp;
        }
    }
    return dp[n];
}`
    }
];

// Canonical Top 155 FAANG Problem Catalog (Indices 7..155 = 149 items; Total = 155)
const catalogSpecs = [
    [217,"Contains Duplicate","Easy","Arrays & Hashing","O(n)","O(n)",["Amazon","Apple","Google"]],
    [242,"Valid Anagram","Easy","Arrays & Hashing","O(n)","O(1)",["Meta","Amazon","Google"]],
    [49,"Group Anagrams","Medium","Arrays & Hashing","O(n*k)","O(n*k)",["Amazon","Meta","Google"]],
    [347,"Top K Frequent Elements","Medium","Arrays & Hashing","O(n)","O(n)",["Meta","Amazon","Google"]],
    [238,"Product of Array Except Self","Medium","Arrays & Hashing","O(n)","O(1)",["Meta","Amazon","Apple"]],
    [36,"Valid Sudoku","Medium","Arrays & Hashing","O(1)","O(1)",["Amazon","Apple","Uber"]],
    [271,"Encode and Decode Strings","Medium","Arrays & Hashing","O(n)","O(n)",["Meta","Google"]],
    [128,"Longest Consecutive Sequence","Medium","Arrays & Hashing","O(n)","O(n)",["Google","Meta","Amazon"]],
    [125,"Valid Palindrome","Easy","Two Pointers","O(n)","O(1)",["Meta","Microsoft"]],
    [167,"Two Sum II - Input Array Is Sorted","Medium","Two Pointers","O(n)","O(1)",["Amazon","Google"]],
    [15,"3Sum","Medium","Two Pointers","O(n^2)","O(1)",["Meta","Amazon","Google"]],
    [11,"Container With Most Water","Medium","Two Pointers","O(n)","O(1)",["Amazon","Google","Meta"]],
    [121,"Best Time to Buy and Sell Stock","Easy","Sliding Window","O(n)","O(1)",["Amazon","Meta","Google"]],
    [3,"Longest Substring Without Repeating Characters","Medium","Sliding Window","O(n)","O(1)",["Amazon","Meta","Google"]],
    [424,"Longest Repeating Character Replacement","Medium","Sliding Window","O(n)","O(1)",["Google","Amazon"]],
    [567,"Permutation in String","Medium","Sliding Window","O(n)","O(1)",["Microsoft","Meta"]],
    [239,"Sliding Window Maximum","Hard","Sliding Window","O(n)","O(k)",["Google","Amazon","Meta"]],
    [20,"Valid Parentheses","Easy","Stack","O(n)","O(n)",["Amazon","Meta","Google"]],
    [155,"Min Stack","Medium","Stack","O(1)","O(n)",["Amazon","Bloomberg"]],
    [150,"Evaluate Reverse Polish Notation","Medium","Stack","O(n)","O(n)",["Amazon","LinkedIn"]],
    [22,"Generate Parentheses","Medium","Stack","O(4^n/sqrt(n))","O(n)",["Google","Meta","Amazon"]],
    [739,"Daily Temperatures","Medium","Stack","O(n)","O(n)",["Meta","Amazon","Google"]],
    [853,"Car Fleet","Medium","Stack","O(n log n)","O(n)",["Google","Amazon"]],
    [84,"Largest Rectangle in Histogram","Hard","Stack","O(n)","O(n)",["Google","Amazon","Meta"]],
    [704,"Binary Search","Easy","Binary Search","O(log n)","O(1)",["Amazon","Google"]],
    [74,"Search a 2D Matrix","Medium","Binary Search","O(log(m*n))","O(1)",["Amazon","Meta"]],
    [875,"Koko Eating Bananas","Medium","Binary Search","O(n log M)","O(1)",["Google","Airbnb"]],
    [153,"Find Minimum in Rotated Sorted Array","Medium","Binary Search","O(log n)","O(1)",["Meta","Amazon","Microsoft"]],
    [33,"Search in Rotated Sorted Array","Medium","Binary Search","O(log n)","O(1)",["Meta","Amazon","Google"]],
    [981,"Time Based Key-Value Store","Medium","Binary Search","O(log n)","O(n)",["Google","Netflix","Apple"]],
    [4,"Median of Two Sorted Arrays","Hard","Binary Search","O(log(min(m,n)))","O(1)",["Google","Amazon","Meta"]],
    [206,"Reverse Linked List","Easy","Linked Lists","O(n)","O(1)",["Meta","Amazon","Google"]],
    [21,"Merge Two Sorted Lists","Easy","Linked Lists","O(n+m)","O(1)",["Amazon","Microsoft"]],
    [143,"Reorder List","Medium","Linked Lists","O(n)","O(1)",["Meta","Amazon"]],
    [19,"Remove Nth Node From End of List","Medium","Linked Lists","O(n)","O(1)",["Meta","Amazon","Google"]],
    [138,"Copy List with Random Pointer","Medium","Linked Lists","O(n)","O(1)",["Meta","Amazon"]],
    [2,"Add Two Numbers","Medium","Linked Lists","O(max(m,n))","O(1)",["Amazon","Google","Meta"]],
    [141,"Linked List Cycle","Easy","Linked Lists","O(n)","O(1)",["Amazon","Microsoft"]],
    [287,"Find the Duplicate Number","Medium","Linked Lists","O(n)","O(1)",["Amazon","Google"]],
    [23,"Merge K Sorted Lists","Hard","Linked Lists","O(N log k)","O(k)",["Meta","Amazon","Google"]],
    [25,"Reverse Nodes in k-Group","Hard","Linked Lists","O(n)","O(1)",["Meta","Amazon","Microsoft"]],
    [226,"Invert Binary Tree","Easy","Trees & Tries","O(n)","O(h)",["Google","Homebrew"]],
    [104,"Maximum Depth of Binary Tree","Easy","Trees & Tries","O(n)","O(h)",["Amazon","LinkedIn"]],
    [543,"Diameter of Binary Tree","Easy","Trees & Tries","O(n)","O(h)",["Meta","Google"]],
    [110,"Balanced Binary Tree","Easy","Trees & Tries","O(n)","O(h)",["Amazon","Google"]],
    [100,"Same Tree","Easy","Trees & Tries","O(n)","O(h)",["Amazon","Meta"]],
    [572,"Subtree of Another Tree","Easy","Trees & Tries","O(m*n)","O(h)",["Meta","Amazon"]],
    [235,"Lowest Common Ancestor of a Binary Search Tree","Medium","Trees & Tries","O(h)","O(1)",["Meta","Amazon","Google"]],
    [236,"Lowest Common Ancestor of a Binary Tree","Medium","Trees & Tries","O(n)","O(h)",["Meta","Amazon","Google"]],
    [102,"Binary Tree Level Order Traversal","Medium","Trees & Tries","O(n)","O(n)",["Meta","Amazon","Microsoft"]],
    [199,"Binary Tree Right Side View","Medium","Trees & Tries","O(n)","O(n)",["Meta","Amazon"]],
    [1448,"Count Good Nodes in Binary Tree","Medium","Trees & Tries","O(n)","O(h)",["Microsoft","Amazon"]],
    [98,"Validate Binary Search Tree","Medium","Trees & Tries","O(n)","O(h)",["Meta","Amazon","Google"]],
    [230,"Kth Smallest Element in a BST","Medium","Trees & Tries","O(h+k)","O(h)",["Uber","Amazon","Meta"]],
    [105,"Construct Binary Tree from Preorder and Inorder Traversal","Medium","Trees & Tries","O(n)","O(n)",["Amazon","Microsoft"]],
    [124,"Binary Tree Maximum Path Sum","Hard","Trees & Tries","O(n)","O(h)",["Meta","Google","Amazon"]],
    [297,"Serialize and Deserialize Binary Tree","Hard","Trees & Tries","O(n)","O(n)",["Meta","Google","LinkedIn"]],
    [208,"Implement Trie Prefix Tree","Medium","Trees & Tries","O(L)","O(N*L)",["Google","Amazon","Twitter"]],
    [211,"Design Add and Search Words Data Structure","Medium","Trees & Tries","O(L)","O(N*L)",["Meta","Google"]],
    [212,"Word Search II","Hard","Trees & Tries","O(M*N*4^L)","O(K*L)",["Amazon","Google","Uber"]],
    [703,"Kth Largest Element in a Stream","Easy","Heaps & Priority Queues","O(n log k)","O(k)",["Amazon","Meta"]],
    [1046,"Last Stone Weight","Easy","Heaps & Priority Queues","O(n log n)","O(n)",["Amazon","Google"]],
    [973,"K Closest Points to Origin","Medium","Heaps & Priority Queues","O(n log k)","O(k)",["Meta","Amazon"]],
    [215,"Kth Largest Element in an Array","Medium","Heaps & Priority Queues","O(n) avg","O(1)",["Meta","Amazon","Google"]],
    [621,"Task Scheduler","Medium","Heaps & Priority Queues","O(n)","O(1)",["Meta","Amazon"]],
    [355,"Design Twitter","Medium","Heaps & Priority Queues","O(k log n)","O(U+T)",["Twitter","Amazon"]],
    [295,"Find Median from Data Stream","Hard","Heaps & Priority Queues","O(log n)","O(n)",["Google","Amazon","Meta"]],
    [78,"Subsets","Medium","Backtracking","O(n*2^n)","O(n)",["Meta","Amazon"]],
    [39,"Combination Sum","Medium","Backtracking","O(2^T)","O(T)",["Airbnb","Amazon","Meta"]],
    [46,"Permutations","Medium","Backtracking","O(n*n!)","O(n)",["Microsoft","Amazon","Google"]],
    [90,"Subsets II","Medium","Backtracking","O(n*2^n)","O(n)",["Meta","Amazon"]],
    [40,"Combination Sum II","Medium","Backtracking","O(2^n)","O(n)",["Amazon","Snapchat"]],
    [79,"Word Search","Medium","Backtracking","O(M*N*3^L)","O(L)",["Amazon","Microsoft","Meta"]],
    [131,"Palindrome Partitioning","Medium","Backtracking","O(n*2^n)","O(n)",["Google","Meta"]],
    [17,"Letter Combinations of a Phone Number","Medium","Backtracking","O(4^n)","O(n)",["Amazon","Meta","Google"]],
    [51,"N-Queens","Hard","Backtracking","O(n!)","O(n^2)",["Google","Amazon","Apple"]],
    [200,"Number of Islands","Medium","Graphs","O(M*N)","O(M*N)",["Amazon","Google","Meta"]],
    [695,"Max Area of Island","Medium","Graphs","O(M*N)","O(M*N)",["Amazon","Meta"]],
    [133,"Clone Graph","Medium","Graphs","O(V+E)","O(V)",["Meta","Google","Amazon"]],
    [286,"Walls and Gates","Medium","Graphs","O(M*N)","O(M*N)",["Meta","Google"]],
    [994,"Rotting Oranges","Medium","Graphs","O(M*N)","O(M*N)",["Amazon","Microsoft"]],
    [417,"Pacific Atlantic Water Flow","Medium","Graphs","O(M*N)","O(M*N)",["Google","Amazon"]],
    [130,"Surrounded Regions","Medium","Graphs","O(M*N)","O(M*N)",["Google","Uber"]],
    [210,"Course Schedule II","Medium","Graphs","O(V+E)","O(V+E)",["Amazon","Google","Meta"]],
    [684,"Redundant Connection","Medium","Graphs","O(V*alpha(V))","O(V)",["Google","Amazon"]],
    [323,"Number of Connected Components in an Undirected Graph","Medium","Graphs","O(V+E)","O(V)",["Google","Meta"]],
    [261,"Graph Valid Tree","Medium","Graphs","O(V+E)","O(V)",["Google","LinkedIn"]],
    [127,"Word Ladder","Hard","Graphs","O(M^2*N)","O(M*N)",["Amazon","Meta","Google"]],
    [332,"Reconstruct Itinerary","Hard","Graphs","O(E log E)","O(E)",["Google","Meta","Netflix"]],
    [1584,"Min Cost to Connect All Points","Medium","Graphs","O(V^2)","O(V)",["Amazon","Microsoft"]],
    [743,"Network Delay Time","Medium","Graphs","O(E log V)","O(V+E)",["Google","Amazon"]],
    [787,"Cheapest Flights Within K Stops","Medium","Graphs","O(K*E)","O(V)",["Airbnb","Amazon","Google"]],
    [269,"Alien Dictionary","Hard","Graphs","O(C)","O(1)",["Meta","Google","Airbnb"]],
    [70,"Climbing Stairs","Easy","1D Dynamic Programming","O(n)","O(1)",["Amazon","Google"]],
    [746,"Min Cost Climbing Stairs","Easy","1D Dynamic Programming","O(n)","O(1)",["Amazon","Microsoft"]],
    [198,"House Robber","Medium","1D Dynamic Programming","O(n)","O(1)",["Amazon","Google","Cisco"]],
    [213,"House Robber II","Medium","1D Dynamic Programming","O(n)","O(1)",["Google","Amazon"]],
    [5,"Longest Palindromic Substring","Medium","1D Dynamic Programming","O(n^2)","O(1)",["Amazon","Microsoft","Meta"]],
    [647,"Palindromic Substrings","Medium","1D Dynamic Programming","O(n^2)","O(1)",["Meta","Google"]],
    [91,"Decode Ways","Medium","1D Dynamic Programming","O(n)","O(1)",["Meta","Google","Uber"]],
    [322,"Coin Change","Medium","1D Dynamic Programming","O(S*n)","O(S)",["Amazon","Google","Meta"]],
    [152,"Maximum Product Subarray","Medium","1D Dynamic Programming","O(n)","O(1)",["LinkedIn","Amazon","Google"]],
    [139,"Word Break","Medium","1D Dynamic Programming","O(n^2)","O(n)",["Meta","Amazon","Google"]],
    [300,"Longest Increasing Subsequence","Medium","1D Dynamic Programming","O(n log n)","O(n)",["Google","Amazon","Microsoft"]],
    [416,"Partition Equal Subset Sum","Medium","1D Dynamic Programming","O(n*sum)","O(sum)",["Meta","Amazon"]],
    [62,"Unique Paths","Medium","2D Dynamic Programming","O(m*n)","O(n)",["Google","Amazon","Meta"]],
    [1143,"Longest Common Subsequence","Medium","2D Dynamic Programming","O(m*n)","O(n)",["Amazon","Google"]],
    [309,"Best Time to Buy and Sell Stock with Cooldown","Medium","2D Dynamic Programming","O(n)","O(1)",["Google","Amazon"]],
    [518,"Coin Change II","Medium","2D Dynamic Programming","O(n*S)","O(S)",["Amazon","Bloomberg"]],
    [494,"Target Sum","Medium","2D Dynamic Programming","O(n*S)","O(S)",["Meta","Google"]],
    [97,"Interleaving String","Medium","2D Dynamic Programming","O(m*n)","O(n)",["Amazon","Apple"]],
    [329,"Longest Increasing Path in a Matrix","Hard","2D Dynamic Programming","O(m*n)","O(m*n)",["Google","Meta","ByteDance"]],
    [115,"Distinct Subsequences","Hard","2D Dynamic Programming","O(m*n)","O(n)",["Google","Amazon"]],
    [312,"Burst Balloons","Hard","2D Dynamic Programming","O(n^3)","O(n^2)",["Google","Amazon"]],
    [10,"Regular Expression Matching","Hard","2D Dynamic Programming","O(m*n)","O(n)",["Meta","Google","Amazon"]],
    [53,"Maximum Subarray","Medium","Greedy & Intervals","O(n)","O(1)",["Amazon","LinkedIn","Microsoft"]],
    [55,"Jump Game","Medium","Greedy & Intervals","O(n)","O(1)",["Amazon","Meta"]],
    [45,"Jump Game II","Medium","Greedy & Intervals","O(n)","O(1)",["Amazon","Google"]],
    [134,"Gas Station","Medium","Greedy & Intervals","O(n)","O(1)",["Amazon","Google"]],
    [846,"Hand of Straights","Medium","Greedy & Intervals","O(n log n)","O(n)",["Google","Amazon"]],
    [1899,"Merge Triplets to Form Target Triplet","Medium","Greedy & Intervals","O(n)","O(1)",["Google"]],
    [763,"Partition Labels","Medium","Greedy & Intervals","O(n)","O(1)",["Amazon","Meta"]],
    [678,"Valid Parenthesis String","Medium","Greedy & Intervals","O(n)","O(1)",["Meta","Amazon"]],
    [57,"Insert Interval","Medium","Greedy & Intervals","O(n)","O(n)",["Google","Meta","LinkedIn"]],
    [56,"Merge Intervals","Medium","Greedy & Intervals","O(n log n)","O(n)",["Meta","Google","Amazon"]],
    [435,"Non-overlapping Intervals","Medium","Greedy & Intervals","O(n log n)","O(1)",["Meta","Amazon"]],
    [253,"Meeting Rooms II","Medium","Greedy & Intervals","O(n log n)","O(n)",["Meta","Google","Amazon"]],
    [48,"Rotate Image","Medium","Bit & Math Geometry","O(n^2)","O(1)",["Amazon","Apple","Microsoft"]],
    [54,"Spiral Matrix","Medium","Bit & Math Geometry","O(m*n)","O(1)",["Microsoft","Amazon","Google"]],
    [73,"Set Matrix Zeroes","Medium","Bit & Math Geometry","O(m*n)","O(1)",["Meta","Amazon"]],
    [202,"Happy Number","Easy","Bit & Math Geometry","O(log n)","O(1)",["Google","Apple"]],
    [66,"Plus One","Easy","Bit & Math Geometry","O(n)","O(1)",["Google","Meta"]],
    [50,"Powx N","Medium","Bit & Math Geometry","O(log n)","O(1)",["Meta","Google","Amazon"]],
    [43,"Multiply Strings","Medium","Bit & Math Geometry","O(m*n)","O(m+n)",["Meta","Microsoft"]],
    [2013,"Detect Squares","Medium","Bit & Math Geometry","O(n)","O(n)",["Google"]],
    [136,"Single Number","Easy","Bit & Math Geometry","O(n)","O(1)",["Amazon","Apple"]],
    [191,"Number of 1 Bits","Easy","Bit & Math Geometry","O(1)","O(1)",["Apple","Microsoft"]],
    [338,"Counting Bits","Easy","Bit & Math Geometry","O(n)","O(1)",["Google","Amazon"]],
    [190,"Reverse Bits","Easy","Bit & Math Geometry","O(1)","O(1)",["Apple","Qualcomm"]],
    [268,"Missing Number","Easy","Bit & Math Geometry","O(n)","O(1)",["Amazon","Microsoft"]],
    [371,"Sum of Two Integers","Medium","Bit & Math Geometry","O(1)","O(1)",["Meta","Apple"]],
    [7,"Reverse Integer","Medium","Bit & Math Geometry","O(log x)","O(1)",["Amazon","Apple","Bloomberg"]],
    [234,"Palindrome Linked List","Easy","Linked Lists","O(n)","O(1)",["Meta","Amazon"]],
    [283,"Move Zeroes","Easy","Two Pointers","O(n)","O(1)",["Meta","Apple"]],
    [169,"Majority Element","Easy","Arrays & Hashing","O(n)","O(1)",["Amazon","Google"]],
    [75,"Sort Colors","Medium","Two Pointers","O(n)","O(1)",["Microsoft","Amazon","Meta"]],
    [560,"Subarray Sum Equals K","Medium","Arrays & Hashing","O(n)","O(n)",["Meta","Google","Amazon"]],
    [34,"Find First and Last Position of Element in Sorted Array","Medium","Binary Search","O(log n)","O(1)",["Meta","LinkedIn"]],
    [148,"Sort List","Medium","Linked Lists","O(n log n)","O(1)",["ByteDance","Amazon"]],
    [114,"Flatten Binary Tree to Linked List","Medium","Trees & Tries","O(n)","O(1)",["Meta","Microsoft"]],
    [394,"Decode String","Medium","Stack","O(n)","O(n)",["Google","Bloomberg","Uber"]],
    [41,"First Missing Positive","Hard","Arrays & Hashing","O(n)","O(1)",["Amazon","Google","Meta"]]
];

const toSlug = (str) => str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const allProblems = [...coreProblems];
catalogSpecs.forEach((spec, idx) => {
    const [lc, title, difficulty, pattern, time, space, companies] = spec;
    const fnName = title.replace(/[^a-zA-Z0-9]/g, "");
    allProblems.push({
        id: coreProblems.length + idx + 1,
        lc,
        title,
        slug: toSlug(title),
        difficulty,
        pattern,
        companies,
        time,
        space,
        isVerified: false,
        statement: `LeetCode #${lc} (${title}): Canonical ${pattern} problem frequently asked in ${companies.join(", ")} technical interviews. Implement an optimal ${time} time and ${space} auxiliary space solution.`,
        example: `Pattern: ${pattern}  |  Target Complexity: Time ${time}, Space ${space}`,
        intuition: `Apply standard ${pattern} invariants to eliminate redundant work and achieve ${time} time complexity.`,
        cpp: `// LeetCode #${lc}: ${title} (${pattern})\n// Complexity Reference | Time: ${time} | Space: ${space}\n#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    template <typename T>\n    T solve${fnName}(const T& input) {\n        // TODO: Implement optimal ${pattern} algorithm\n        return input;\n    }\n};`,
        py: `# LeetCode #${lc}: ${title} (${pattern})\n# Complexity Reference | Time: ${time} | Space: ${space}\nfrom typing import Any\n\nclass Solution:\n    def solve_${fnName.toLowerCase()}(self, data: Any) -> Any:\n        # TODO: Implement optimal ${pattern} algorithm\n        return data`,
        js: `// LeetCode #${lc}: ${title} (${pattern})\n// Complexity Reference | Time: ${time} | Space: ${space}\nfunction solve${fnName}(data) {\n    // TODO: Implement optimal ${pattern} algorithm\n    return data;\n}`
    });
});

// State & Persistence
const STORAGE_KEY = "sagar_dsa_155_solved_v1";
let solvedSet = new Set(
    JSON.parse(localStorage.getItem(STORAGE_KEY) || "null") ||
    allProblems.slice(0, 118).map(p => p.lc)
);
let selectedProblemId = allProblems[0].id;
let activeLang = "cpp";
let activeDiff = "ALL";
let activePattern = "ALL";
let activeStatus = "ALL";
let searchQuery = "";
let currentFiltered = [...allProblems];

// Populate Pattern Dropdown Dynamically
const patternSelect = document.getElementById("pattern-select");
const uniquePatterns = [...new Set(allProblems.map(p => p.pattern))];
patternSelect.options[0].textContent = `All ${uniquePatterns.length} FAANG Patterns (${allProblems.length})`;
uniquePatterns.forEach(pat => {
    const opt = document.createElement("option");
    opt.value = pat;
    opt.textContent = pat;
    patternSelect.appendChild(opt);
});

function updateTelemetryHeader() {
    const count = solvedSet.size;
    document.getElementById("solved-counter").textContent = `${count} / ${allProblems.length}`;
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...solvedSet]));
}

function getFilteredProblems() {
    const q = searchQuery.trim().toLowerCase();
    return allProblems.filter(p => {
        const matchDiff = activeDiff === "ALL" || p.difficulty === activeDiff;
        const matchPat = activePattern === "ALL" || p.pattern === activePattern;
        const isSolved = solvedSet.has(p.lc);
        const matchStatus = activeStatus === "ALL" ||
            (activeStatus === "SOLVED" && isSolved) ||
            (activeStatus === "UNSOLVED" && !isSolved);
        const matchQuery = !q ||
            p.title.toLowerCase().includes(q) ||
            String(p.lc).includes(q) ||
            p.pattern.toLowerCase().includes(q) ||
            p.companies.some(c => c.toLowerCase().includes(q));
        return matchDiff && matchPat && matchStatus && matchQuery;
    });
}

function resetAllFilters() {
    searchQuery = "";
    activeDiff = "ALL";
    activePattern = "ALL";
    activeStatus = "ALL";
    document.getElementById("search-input").value = "";
    patternSelect.value = "ALL";
    document.getElementById("status-select").value = "ALL";
    document.querySelectorAll(".diff-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.diff === "ALL");
    });
    renderProblemList();
}

function renderProblemList() {
    const listEl = document.getElementById("problem-list");
    listEl.innerHTML = "";
    currentFiltered = getFilteredProblems();

    if (currentFiltered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-state";
        empty.innerHTML = `
            <p>No problems match your current search or filter criteria.</p>
            <button class="btn btn-gold" id="reset-filters-btn">Reset All Filters</button>
        `;
        empty.querySelector("#reset-filters-btn").addEventListener("click", resetAllFilters);
        listEl.appendChild(empty);
        return;
    }

    currentFiltered.forEach(p => {
        const row = document.createElement("div");
        row.className = `problem-item ${p.id === selectedProblemId ? "selected" : ""}`;
        row.dataset.id = p.id;
        const badgeCls = p.difficulty === "Easy" ? "badge-easy" :
                         p.difficulty === "Medium" ? "badge-medium" : "badge-hard";
        row.innerHTML = `
            <input type="checkbox" class="solve-check" ${solvedSet.has(p.lc) ? "checked" : ""}>
            <div class="prob-meta">
                <div class="prob-title-row">
                    <span class="prob-name">${p.lc}. ${p.title}</span>
                    <span class="badge ${badgeCls}">${p.difficulty}</span>
                </div>
                <div class="prob-tags">
                    <span>${p.pattern}</span>
                    <span>&bull; ${p.time}</span>
                </div>
            </div>
        `;
        row.querySelector(".solve-check").addEventListener("click", (e) => {
            e.stopPropagation();
            if (e.target.checked) solvedSet.add(p.lc);
            else solvedSet.delete(p.lc);
            updateTelemetryHeader();
            if (activeStatus !== "ALL") renderProblemList();
        });
        row.addEventListener("click", () => {
            selectedProblemId = p.id;
            renderProblemList();
            renderProblemDetail();
        });
        listEl.appendChild(row);
    });
}

function renderProblemDetail() {
    const p = allProblems.find(item => item.id === selectedProblemId) || allProblems[0];
    const badgeCls = p.difficulty === "Easy" ? "badge-easy" :
                     p.difficulty === "Medium" ? "badge-medium" : "badge-hard";
    const lcUrl = `https://leetcode.com/problems/${p.slug}/`;

    document.getElementById("problem-detail").innerHTML = `
        <div class="detail-header">
            <div class="detail-top-row">
                <div style="display:flex;align-items:center;gap:0.6rem;">
                    <span class="badge ${badgeCls}">${p.difficulty}</span>
                    <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--gold);">${p.pattern}</span>
                </div>
                <a class="btn" href="${lcUrl}" target="_blank" rel="noopener noreferrer">Open on LeetCode &#8599;</a>
            </div>
            <h1 class="detail-title">${p.lc}. ${p.title}</h1>
            <div class="company-chips">
                ${p.companies.map(c => `<span class="company-chip">${c}</span>`).join("")}
            </div>
        </div>
        <div class="section-box">
            <span class="section-label">Problem Specification</span>
            <p class="desc-text">${p.statement}</p>
        </div>
        <div class="section-box">
            <span class="section-label">Example Trace</span>
            <p class="desc-text" style="font-family:var(--font-mono);font-size:0.78rem;">${p.example}</p>
        </div>
        <div class="section-box">
            <span class="section-label">Optimal Algorithmic Intuition</span>
            <p class="desc-text">${p.intuition}</p>
        </div>
        <div class="complexity-grid">
            <div class="comp-card">
                <span class="section-label">Time Complexity</span>
                <div class="comp-val">${p.time}</div>
            </div>
            <div class="comp-card">
                <span class="section-label">Auxiliary Space</span>
                <div class="comp-val">${p.space}</div>
            </div>
        </div>
    `;

    const statusTag = document.getElementById("code-status-tag");
    statusTag.textContent = p.isVerified ? "Verified Optimal Solution" : "Complexity Template";
    document.getElementById("code-viewer").textContent = p[activeLang];
}

// Event Listeners
document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProblemList();
});

patternSelect.addEventListener("change", (e) => {
    activePattern = e.target.value;
    renderProblemList();
});

document.getElementById("status-select").addEventListener("change", (e) => {
    activeStatus = e.target.value;
    renderProblemList();
});

document.querySelectorAll(".diff-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".diff-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeDiff = btn.dataset.diff;
        renderProblemList();
    });
});

document.querySelectorAll(".lang-tab").forEach(tab => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".lang-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeLang = tab.dataset.lang;
        renderProblemDetail();
    });
});

document.getElementById("copy-code-btn").addEventListener("click", () => {
    const code = document.getElementById("code-viewer").textContent;
    navigator.clipboard.writeText(code);
    const btn = document.getElementById("copy-code-btn");
    btn.textContent = "Copied!";
    setTimeout(() => btn.textContent = "Copy Solution", 1500);
});

document.getElementById("export-json-btn").addEventListener("click", () => {
    const payload = {
        engineer: "Sagar Maity (@maitysagar0605-beep)",
        exportedAt: new Date().toISOString(),
        solvedCount: solvedSet.size,
        totalProblems: allProblems.length,
        solvedIds: [...solvedSet].sort((a, b) => a - b)
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sagar-dsa-${allProblems.length}-telemetry.json`;
    a.click();
    URL.revokeObjectURL(url);
});

document.getElementById("import-json-btn").addEventListener("click", () => {
    document.getElementById("import-json-input").click();
});

document.getElementById("import-json-input").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const data = JSON.parse(ev.target.result);
            if (Array.isArray(data.solvedIds)) {
                const validIds = new Set(allProblems.map(p => p.lc));
                solvedSet = new Set(data.solvedIds.filter(id => validIds.has(id)));
                updateTelemetryHeader();
                renderProblemList();
            }
        } catch (err) {
            alert("Invalid telemetry JSON file.");
        }
    };
    reader.readAsText(file);
    e.target.value = "";
});

// Keyboard Arrow Navigation
document.addEventListener("keydown", (e) => {
    if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "SELECT") return;
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (currentFiltered.length === 0) return;
    e.preventDefault();
    const idx = currentFiltered.findIndex(p => p.id === selectedProblemId);
    const nextIdx = e.key === "ArrowDown"
        ? (idx + 1) % currentFiltered.length
        : (idx - 1 + currentFiltered.length) % currentFiltered.length;
    selectedProblemId = currentFiltered[nextIdx].id;
    renderProblemList();
    renderProblemDetail();
    const activeRow = document.querySelector(`.problem-item[data-id="${selectedProblemId}"]`);
    if (activeRow) activeRow.scrollIntoView({ block: "nearest" });
});

updateTelemetryHeader();
renderProblemList();
renderProblemDetail();