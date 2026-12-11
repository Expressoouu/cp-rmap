// Problem refs: cses:<id> | cf:<contest><index> | lc:<slug> | ac:<atcoder dp task> | full URL
export type Problem = [name: string, ref: string];
export type Pattern = [name: string, problems: Problem[]];
export type Topic = { name: string; note?: string; level?: "master"; patterns: Pattern[] };
export type Section = { section: string; topics: Topic[] };

export const ROADMAP: Section[] = [
 { section: "Data Structures", topics: [
  { name: "Arrays, prefix sums, difference arrays, 2D prefix sums", note: "🟡 2D prefix sums in LIBRARY/misc/prefix_sum_2d.cpp; 1D prefix / difference array not in library", patterns: [
    ["Static range sum", [["Static Range Sum Queries","cses:1646"],["Number of Ways","cf:466C"],["Range Sum Query 2D","lc:range-sum-query-2d-immutable"]]],
    ["Prefix sum + hashmap (count subarrays)", [["Subarray Sums II","cses:1661"],["Subarray Divisibility","cses:1662"],["Subarray Sum Equals K","lc:subarray-sum-equals-k"],["Continuous Subarray Sum","lc:continuous-subarray-sum"]]],
    ["Difference array (range add offline)", [["Greg and Array","cf:295A"],["Little Girl and Maximum Sum","cf:276C"],["Corporate Flight Bookings","lc:corporate-flight-bookings"]]],
    ["2D prefix sums / submatrix", [["Forest Queries","cses:1652"],["Number of Submatrices That Sum to Target","lc:number-of-submatrices-that-sum-to-target"]]],
    ["Max subarray (Kadane / prefix min)", [["Maximum Subarray Sum","cses:1643"],["Maximum Subarray Sum II","cses:1644"]]],
  ]},
  { name: "Sorting, binary search (on answer too)", patterns: [
    ["Sort + lower_bound / counting", [["Distinct Numbers","cses:1621"],["Concert Tickets","cses:1091"],["Pair of Topics","cf:1324D"]]],
    ["Binary search on answer (monotone predicate)", [["Factory Machines","cses:1620"],["Array Division","cses:1085"],["Maximum Median","cf:1201C"],["Sagheer and Nubian Market","cf:812C"],["Koko Eating Bananas","lc:koko-eating-bananas"]]],
    ["Binary search on rotated / tricky structure", [["Find Minimum in Rotated Sorted Array","lc:find-minimum-in-rotated-sorted-array"],["Median of Two Sorted Arrays","lc:median-of-two-sorted-arrays"],["Find K-th Smallest Pair Distance","lc:find-k-th-smallest-pair-distance"]]],
    ["Custom comparator sorting", [["Tasks and Deadlines","cses:1630"],["Stick Lengths","cses:1074"]]],
  ]},
  { name: "Two pointers, sliding window", patterns: [
    ["Pair sum on sorted array", [["Sum of Two Values","cses:1640"],["Sum of Three Values","cses:1641"],["Ferris Wheel","cses:1090"],["Apartments","cses:1084"]]],
    ["Variable window (longest valid)", [["Books","cf:279B"],["Playlist","cses:1141"],["Longest Substring Without Repeating","lc:longest-substring-without-repeating-characters"]]],
    ["Count windows / at-most-K trick", [["Subarray Sums I","cses:1660"],["Subarray Distinct Values","cses:2428"],["Subarrays with K Different Integers","lc:subarrays-with-k-different-integers"]]],
    ["Min window covering a requirement", [["Minimum Window Substring","lc:minimum-window-substring"]]],
  ]},
  { name: "Stacks, queues, deques (monotonic stack/queue)", patterns: [
    ["Bracket matching stack", [["Longest Regular Bracket Sequence","cf:5C"],["Alternating Current","cf:343B"]]],
    ["Next/previous smaller element", [["Nearest Smaller Values","cses:1645"],["Daily Temperatures","lc:daily-temperatures"],["Sum of Subarray Minimums","lc:sum-of-subarray-minimums"]]],
    ["Largest rectangle / contribution", [["Advertisement","cses:1142"],["Largest Rectangle in Histogram","lc:largest-rectangle-in-histogram"],["Mike and Feet","cf:547B"],["Maximal Rectangle","lc:maximal-rectangle"]]],
    ["Monotonic deque (window max/min)", [["Sliding Window Maximum","lc:sliding-window-maximum"],["Shortest Subarray with Sum at Least K","lc:shortest-subarray-with-sum-at-least-k"]]],
  ]},
  { name: "Sets, maps, hashing (custom hash for CF anti-hack)", patterns: [
    ["Frequency maps", [["Registration System","cf:4C"],["Group Anagrams","lc:group-anagrams"]]],
    ["multiset as a sorted bag", [["Concert Tickets","cses:1091"],["Traffic Lights","cses:1163"],["Room Allocation","cses:1164"],["Towers","cses:1073"]]],
    ["Two multisets (sliding median)", [["Sliding Median","cses:1076"],["Sliding Cost","cses:1077"]]],
    ["Anti-hash: read & apply splitmix64", [["Blowing up unordered_map (blog)","https://codeforces.com/blog/entry/62393"]]],
  ]},
  { name: "Segment tree (point/range update, range query), lazy propagation", note: "✅ seg_tree.cpp, seg_lazy.cpp", patterns: [
    ["Point update, range query", [["Dynamic Range Sum Queries","cses:1648"],["Dynamic Range Minimum Queries","cses:1649"],["Xenia and Bit Operations","cf:339D"]]],
    ["Merge non-trivial nodes", [["Subarray Sum Queries","cses:1190"],["Prefix Sum Queries","cses:2166"],["Sereja and Brackets","cf:380C"]]],
    ["Descend the tree (first ≥ x / k-th)", [["Hotel Queries","cses:1143"],["List Removals","cses:1749"]]],
    ["Lazy propagation", [["Range Updates and Sums","cses:1735"],["Polynomial Queries","cses:1736"],["Circular RMQ","cf:52C"],["XOR on Segment","cf:242E"]]],
    ["Offline queries sorted by endpoint", [["Distinct Values Queries","cses:1734"],["Pizzeria Queries","cses:2206"]]],
  ]},
  { name: "Fenwick tree (BIT), range update/range query, 2D BIT", note: "🟡 fenTree.cpp, binJmp_fenwickTree.cpp — range-update BIT and 2D BIT missing", patterns: [
    ["Inversion counting", [["Enemy is weak","cf:61E"],["Pashmak and Parmida's problem","cf:459D"],["Count of Smaller Numbers After Self","lc:count-of-smaller-numbers-after-self"]]],
    ["BIT + coordinate compression", [["Petya and Array","cf:1042D"],["Salary Queries","cses:1144"]]],
    ["Range update / point query", [["Range Update Queries","cses:1651"]]],
    ["2D BIT", [["Forest Queries II","cses:1739"]]],
    ["BIT binary lifting (k-th order stat)", [["Multiset","cf:1354D"]]],
  ]},
  { name: "Sparse table (RMQ)", note: "✅ sparse_table.cpp", patterns: [
    ["Idempotent O(1) query", [["Static Range Minimum Queries","cses:1647"]]],
    ["Sparse table + binary search", [["Maximal Intersection","cf:1029C"],["Mike and Feet","cf:547B"]]],
  ]},
  { name: "Disjoint Set Union, DSU on tree", note: "🟡 dsu.cpp done; DSU on tree missing", patterns: [
    ["Components / connectivity", [["Road Construction","cses:1676"],["Learning Languages","cf:277A"],["Roads not only in Berland","cf:25D"],["Accounts Merge","lc:accounts-merge"]]],
    ["DSU with constraints / equations", [["Satisfiability of Equality Equations","lc:satisfiability-of-equality-equations"],["Redundant Connection","lc:redundant-connection"]]],
    ["Small-to-large / DSU on tree", [["Distinct Colors","cses:1139"],["Lomsat gelral","cf:600E"],["Blood Cousins","cf:208E"]]],
  ]},
  { name: "Trie (incl. bitwise trie for XOR)", note: "🟡 trie.cpp done for strings; bitwise trie missing", patterns: [
    ["Bitwise trie: max XOR pair", [["Maximum XOR of Two Numbers","lc:maximum-xor-of-two-numbers-in-an-array"],["Vasiliy's Multiset","cf:706D"]]],
    ["XOR prefix + trie", [["Sausage Maximization","cf:282E"]]],
    ["Trie with counts / offline", [["Choosing The Commander","cf:817E"],["Maximum XOR With an Element From Array","lc:maximum-xor-with-an-element-from-array"]]],
  ]},
  { name: "Persistent segment tree (light exposure)", patterns: [
    ["Versioned arrays", [["Range Queries and Copies","cses:1737"],["Persistent Bookcase","cf:707D"]]],
    ["k-th / count on range via versions", [["Army Creation","cf:813E"],["Till I Collapse","cf:786C"]]],
  ]},
  { name: "Ordered set / policy tree (GNU PBDS)", patterns: [
    ["order_of_key / find_by_order", [["Josephus Problem II","cses:2163"],["List Removals","cses:1749"],["Salary Queries","cses:1144"],["Nested Ranges Count","cses:2169"]]],
  ]},
  { name: "Sqrt decomposition, Mo's algorithm", level: "master", patterns: [
    ["Block decomposition", [["Holes","cf:13E"],["Anton and Permutation","cf:785E"]]],
    ["Mo's algorithm (offline range queries)", [["Powerful array","cf:86D"],["XOR and Favorite Number","cf:617E"],["Little Elephant and Array","cf:220B"]]],
  ]},
  { name: "DSU with rollback, offline tricks", level: "master", patterns: [
    ["Reverse the deletions", [["Destroying Array","cf:722C"]]],
    ["Rollback DSU", [["Envy","cf:891C"]]],
    ["Offline dynamic connectivity (segment tree over time)", [["Dynamic Connectivity","cses:2133"],["Extending Set of Points","cf:1140F"]]],
  ]},
  { name: "Parallel binary search", level: "master", patterns: [
    ["Binary search every query at once", [["Meteors","https://www.spoj.com/problems/METEORS/"],["Stamp Rally","https://atcoder.jp/contests/agc002/tasks/agc002_d"]]],
  ]},
 ]},

 { section: "Graphs", topics: [
  { name: "BFS, DFS, connected components", note: "✅ bfs.cpp, dfs.cpp", patterns: [
    ["Grid flood fill", [["Counting Rooms","cses:1192"],["Number of Islands","lc:number-of-islands"]]],
    ["Shortest path in unweighted graph + path recovery", [["Labyrinth","cses:1193"],["Message Route","cses:1667"],["Word Ladder","lc:word-ladder"]]],
    ["Multi-source BFS", [["Monsters","cses:1194"],["Rotting Oranges","lc:rotting-oranges"]]],
    ["Cycle detection / reconstruction", [["Round Trip","cses:1669"],["Round Trip II","cses:1678"]]],
    ["BFS-order reasoning", [["Valid BFS?","cf:1037D"],["Cover it!","cf:1176E"]]],
  ]},
  { name: "Topological sort", note: "✅ topoSort.cpp", patterns: [
    ["Order from constraints", [["Course Schedule","cses:1679"],["Fox And Names","cf:510C"]]],
    ["DP on DAG", [["Longest Flight Route","cses:1680"],["Game Routes","cses:1681"],["Longest Path (AtCoder)","ac:dp_g"]]],
    ["Orienting edges to keep acyclic", [["Directing Edges","cf:1385E"]]],
  ]},
  { name: "Dijkstra, Bellman-Ford, Floyd-Warshall", patterns: [
    ["Plain Dijkstra", [["Shortest Routes I","cses:1671"],["Dijkstra?","cf:20C"],["Network Delay Time","lc:network-delay-time"]]],
    ["Dijkstra on state graph (layers)", [["Flight Discount","cses:1195"],["Cheapest Flights Within K Stops","lc:cheapest-flights-within-k-stops"]]],
    ["Count / min-max paths with Dijkstra", [["Investigation","cses:1202"],["Flight Routes","cses:1196"]]],
    ["Minimax path", [["Path With Minimum Effort","lc:path-with-minimum-effort"],["Swim in Rising Water","lc:swim-in-rising-water"]]],
    ["Bellman-Ford / negative cycles", [["High Score","cses:1673"],["Cycle Finding","cses:1197"]]],
    ["Floyd-Warshall (incl. reversed insertion)", [["Shortest Routes II","cses:1672"],["Greg and Graph","cf:295B"]]],
  ]},
  { name: "MST: Kruskal, Prim", patterns: [
    ["Basic MST", [["Road Reparation","cses:1675"],["Min Cost to Connect All Points","lc:min-cost-to-connect-all-points"]]],
    ["MST with virtual node / special edges", [["Make It Connected","cf:1095F"]]],
    ["MST + LCA (edge must be included)", [["Minimum spanning tree for each edge","cf:609E"],["Critical and Pseudo-Critical Edges","lc:find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree"]]],
    ["Verify a tree metric", [["Design Tutorial: Inverse the Problem","cf:472D"]]],
  ]},
  { name: "Bipartite check", note: "✅ bipartitie.cpp", patterns: [
    ["2-coloring", [["Building Teams","cses:1668"],["Is Graph Bipartite?","lc:is-graph-bipartite"],["Possible Bipartition","lc:possible-bipartition"]]],
    ["Counting via bipartition", [["Beautiful Graph","cf:1093D"],["Mahmoud and Ehab and the bipartiteness","cf:862B"]]],
  ]},
  { name: "Bridges and articulation points", patterns: [
    ["Find bridges", [["Critical Connections in a Network","lc:critical-connections-in-a-network"],["Necessary Roads","cses:2076"]]],
    ["Articulation points", [["Necessary Cities","cses:2077"]]],
    ["Bridge tree / 2-edge-connected", [["We Need More Bosses","cf:1000E"],["Bertown roads","cf:118E"]]],
  ]},
  { name: "SCC (Tarjan/Kosaraju)", patterns: [
    ["Strong connectivity check", [["Flight Routes Check","cses:1682"]]],
    ["Label components", [["Planets and Kingdoms","cses:1683"],["Checkposts","cf:427C"]]],
    ["Condensation DAG + DP", [["Coin Collector","cses:1686"]]],
    ["2-SAT", [["Giant Pizza","cses:1684"]]],
  ]},
  { name: "LCA (binary lifting), Euler tour on trees", note: "✅ lca.cpp, bin_jmp.cpp, eularTour.cpp", patterns: [
    ["k-th ancestor", [["Company Queries I","cses:1687"],["Kth Ancestor of a Tree Node","lc:kth-ancestor-of-a-tree-node"]]],
    ["LCA and distances", [["Company Queries II","cses:1688"],["Distance Queries","cses:1135"],["Misha, Grisha and Underground","cf:832D"]]],
    ["Path counting with LCA + diff on tree", [["Counting Paths","cses:1136"],["Fools and Roads","cf:191C"]]],
    ["Euler tour + segment tree / BIT", [["Subtree Queries","cses:1137"],["Path Queries","cses:1138"],["Propagating tree","cf:383C"],["New Year Tree","cf:620E"]]],
    ["Ancestor checks with tin/tout", [["Tree Queries","cf:1328E"]]],
    ["Functional graph jumping", [["Planets Queries I","cses:1750"],["Planets Queries II","cses:1160"]]],
  ]},
  { name: "Tree DP, rerooting technique", patterns: [
    ["Subtree aggregation", [["Subordinates","cses:1674"],["Tree Matching","cses:1130"],["Tree Diameter","cses:1131"]]],
    ["Rerooting (answer for every root)", [["Tree Distances I","cses:1132"],["Tree Distances II","cses:1133"],["Tree Painting","cf:1187E"],["Tree with Maximum Cost","cf:1092F"],["Sum of Distances in Tree","lc:sum-of-distances-in-tree"]]],
    ["Rerooting with edge direction", [["Choosing Capital for Treeland","cf:219D"],["Maximum White Subtree","cf:1324F"]]],
  ]},
  { name: "0-1 BFS", patterns: [
    ["Deque BFS on 0/1 weights", [["Minimum Cost to Make at Least One Valid Path","lc:minimum-cost-to-make-at-least-one-valid-path-in-a-grid"],["Chamber of Secrets","cf:173B"]]],
    ["0-1 BFS with limited moves", [["Labyrinth","cf:1063B"]]],
  ]},
  { name: "Basic flow (Ford-Fulkerson/Edmonds-Karp) — awareness", patterns: [
    ["Max flow / min cut", [["Download Speed","cses:1694"],["Police Chase","cses:1695"]]],
    ["Bipartite matching", [["School Dance","cses:1696"]]],
    ["Flow modeling", [["Distinct Routes","cses:1711"],["Soldier and Traveling","cf:546E"]]],
  ]},
  { name: "Small-to-large merging", level: "master", patterns: [
    ["Merge child maps into the biggest", [["Dominant Indices","cf:1009F"],["Blood Cousins Return","cf:246E"],["Lomsat gelral","cf:600E"]]],
  ]},
  { name: "Heavy-light decomposition", level: "master", patterns: [
    ["Path queries with point updates", [["Path Queries II","cses:2134"],["QTREE","https://www.spoj.com/problems/QTREE/"]]],
    ["Path + subtree updates", [["Water Tree","cf:343D"]]],
  ]},
  { name: "Centroid decomposition (light exposure)", level: "master", patterns: [
    ["Find the centroid", [["Finding a Centroid","cses:2079"]]],
    ["Count paths through centroids", [["Fixed-Length Paths I","cses:2080"]]],
    ["Centroid tree queries / structure", [["Xenia and Tree","cf:342E"],["Ciel the Commander","cf:321C"]]],
  ]},
  { name: "Tree diameter and center properties", level: "master", patterns: [
    ["Diameter-based reasoning", [["Three Paths on a Tree","cf:1294F"],["Minimum Diameter Tree","cf:1085D"]]],
  ]},
  { name: "Euler path / circuit", level: "master", patterns: [
    ["Undirected Euler circuit", [["Mail Delivery","cses:1691"],["One-Way Reform","cf:723E"]]],
    ["Directed Euler path", [["Teleporters Path","cses:1693"],["De Bruijn Sequence","cses:1692"]]],
  ]},
  { name: "Functional graphs, permutation cycles", level: "master", patterns: [
    ["Cycle + tail in functional graph", [["Planets Cycles","cses:1751"],["Badge","cf:1020B"]]],
    ["Permutation cycle decomposition", [["Books Exchange (hard)","cf:1249B2"],["Couples Holding Hands","lc:couples-holding-hands"]]],
  ]},
  { name: "Shortest-path DAG tricks", level: "master", patterns: [
    ["Edges on some/all shortest paths", [["Berland and the Shortest Paths","cf:1005F"],["Navigation System","cf:1320B"]]],
  ]},
 ]},

 { section: "Dynamic Programming", topics: [
  { name: "Warm-up: 1D / grid DP", patterns: [
    ["Counting ways", [["Dice Combinations","cses:1633"],["Coin Combinations I","cses:1635"],["Coin Combinations II","cses:1636"],["Grid Paths","cses:1638"]]],
    ["Min/max over choices", [["Frog 1","ac:dp_a"],["Frog 2","ac:dp_b"],["Vacation","ac:dp_c"],["Boredom","cf:455A"],["Cut Ribbon","cf:189A"],["Removing Digits","cses:1637"]]],
    ["DP with extra state dimension", [["Array Description","cses:1746"],["Counting Towers","cses:2413"],["Flowers","cf:474D"]]],
  ]},
  { name: "Knapsack (0/1, unbounded)", patterns: [
    ["0/1 knapsack by weight", [["Knapsack 1","ac:dp_d"],["Book Shop","cses:1158"]]],
    ["Swap dimensions (dp over value)", [["Knapsack 2","ac:dp_e"]]],
    ["Subset sum / bitset", [["Money Sums","cses:1745"],["Two Sets II","cses:1093"],["Partition Equal Subset Sum","lc:partition-equal-subset-sum"]]],
    ["Unbounded knapsack", [["Minimizing Coins","cses:1634"],["Coin Change II","lc:coin-change-ii"]]],
  ]},
  { name: "LIS, LCS and variants", patterns: [
    ["LIS in O(n log n)", [["Increasing Subsequence","cses:1145"],["Bubble Sort Graph","cf:340D"],["Russian Doll Envelopes","lc:russian-doll-envelopes"]]],
    ["Counting LIS", [["Number of Longest Increasing Subsequence","lc:number-of-longest-increasing-subsequence"]]],
    ["LCS + reconstruction", [["LCS (AtCoder)","ac:dp_f"],["Shortest Common Supersequence","lc:shortest-common-supersequence"]]],
    ["Edit distance family", [["Edit Distance","cses:1639"],["Distinct Subsequences","lc:distinct-subsequences"]]],
  ]},
  { name: "Interval DP", patterns: [
    ["Game on a deque", [["Removal Game","cses:1097"],["Deque (AtCoder)","ac:dp_l"]]],
    ["Merge cost", [["Slimes","ac:dp_n"],["Burst Balloons","lc:burst-balloons"]]],
    ["Cut a rectangle", [["Rectangle Cutting","cses:1744"]]],
  ]},
  { name: "DP on subsets (bitmask DP)", patterns: [
    ["Assignment / matching", [["Matching (AtCoder)","ac:dp_o"],["Smallest Sufficient Team","lc:smallest-sufficient-team"]]],
    ["Hamiltonian path / TSP", [["Hamiltonian Flights","cses:1690"],["Kefa and Dishes","cf:580D"],["Shortest Path Visiting All Nodes","lc:shortest-path-visiting-all-nodes"]]],
    ["Packing into bins", [["Elevator Rides","cses:1653"],["Partition to K Equal Sum Subsets","lc:partition-to-k-equal-sum-subsets"]]],
    ["Submask enumeration", [["Grouping (AtCoder)","ac:dp_u"]]],
    ["Counting with mask + last", [["Playlist for Polycarp (easy)","cf:1185G1"],["A Simple Task","cf:11D"]]],
  ]},
  { name: "Digit DP", note: "✅ digitdp.cpp", patterns: [
    ["Count numbers ≤ N with property", [["Counting Numbers","cses:2220"],["Classy Numbers","cf:1036C"],["Number of Digit One","lc:number-of-digit-one"]]],
    ["Digit sum modulo", [["Digit Sum (AtCoder)","ac:dp_s"]]],
  ]},
  { name: "DP on trees", patterns: [
    ["Independent set / coloring", [["Independent Set (AtCoder)","ac:dp_p"],["House Robber III","lc:house-robber-iii"]]],
    ["Choosing values per node", [["Parsa's Humongous Tree","cf:1528A"]]],
    ["Path through node", [["Binary Tree Maximum Path Sum","lc:binary-tree-maximum-path-sum"]]],
    ["Rerooting counting", [["Subtree (AtCoder)","ac:dp_v"]]],
  ]},
  { name: "Bitmask + broken profile (light exposure)", patterns: [
    ["Tilings", [["Counting Tilings","cses:2181"]]],
  ]},
  { name: "Convex hull trick / D&C optimization (light exposure)", patterns: [
    ["CHT (lines, min query)", [["Frog 3","ac:dp_z"],["Kalila and Dimna in the Logging Industry","cf:319C"],["Product Sum","cf:631E"]]],
    ["Divide & conquer optimization", [["Ciel and Gondolas","cf:321E"]]],
  ]},
  { name: "Matrix exponentiation for linear recurrences", note: "✅ matrix.cpp", patterns: [
    ["Fibonacci-like recurrences", [["Fibonacci Numbers","cses:1722"],["Throwing Dice","cses:1096"],["Plant","cf:185A"]]],
    ["Counting walks of length k", [["Graph Paths I","cses:1723"],["Tetrahedron","cf:166E"],["Walk (AtCoder)","ac:dp_r"]]],
  ]},
  { name: "DP with prefix-sum speedups", level: "master", patterns: [
    ["Range transitions via prefix sums", [["Candies (AtCoder)","ac:dp_m"],["Riding in a Lift","cf:479E"]]],
    ["Segment tree over DP states", [["Intervals (AtCoder)","ac:dp_w"]]],
  ]},
  { name: "Sort by exchange argument, then DP", level: "master", patterns: [
    ["Order items, then knapsack", [["Tower (AtCoder)","ac:dp_x"]]],
  ]},
  { name: "Li Chao tree", level: "master", patterns: [
    ["Line insert / min query", [["Monster Game I","cses:2084"],["Monster Game II","cses:2085"]]],
    ["Li Chao + small-to-large", [["Escape Through Leaf","cf:932F"]]],
  ]},
  { name: "Bitset knapsack", level: "master", patterns: [
    ["Subset sums with bitset", [["School Excursion","cses:1706"],["PolandBall and Gifts","cf:755F"],["PermuTree (hard)","cf:1856E2"]]],
  ]},
  { name: "SOS DP (sum over subsets)", level: "master", patterns: [
    ["Subset / superset sums", [["Bit Problem","cses:1654"],["Compatible Numbers","cf:165E"]]],
    ["SOS + inclusion-exclusion", [["Jzzhu and Numbers","cf:449D"]]],
    ["SOS keeping top-2", [["Bits And Pieces","cf:1208F"]]],
  ]},
 ]},

 { section: "Math", topics: [
  { name: "Modular arithmetic, modular inverse", note: "🟡 binomial.cpp has Fermat inverse; extended Euclid missing", patterns: [
    ["Inverse via Fermat", [["Exponentiation II","cses:1712"],["Santa's Bot","cf:1279D"]]],
    ["Big exponents mod", [["Super Pow","lc:super-pow"]]],
  ]},
  { name: "GCD/LCM, extended Euclidean algorithm", patterns: [
    ["Linear Diophantine", [["Line","cf:7C"]]],
    ["GCD over divisors", [["Common Divisors","cses:1081"]]],
    ["LCM + inclusion-exclusion", [["Ugly Number III","lc:ugly-number-iii"]]],
  ]},
  { name: "Sieve, prime factorization", note: "🟡 seieve.cpp sieve works; factorization get() broken (SPF commented out)", patterns: [
    ["Sieve primes", [["Count Primes","lc:count-primes"],["Sherlock and his girlfriend","cf:776B"],["T-primes","cf:230B"]]],
    ["Smallest prime factor / factorize many", [["Almost Prime","cf:26A"],["Counting Divisors","cses:1713"]]],
  ]},
  { name: "Combinatorics: nCr mod p, Pascal, permutations", note: "✅ binomial.cpp, pascal.cpp", patterns: [
    ["nCr with factorials", [["Binomial Coefficients","cses:1079"],["Creating Strings II","cses:1715"],["Close Tuples (hard)","cf:1462E2"]]],
    ["Stars and bars", [["Distributing Apples","cses:1716"],["Two Arrays","cf:1288C"]]],
    ["Derangements", [["Christmas Party","cses:1717"]]],
  ]},
  { name: "Basic probability / expected value", patterns: [
    ["Linearity of expectation", [["Let's Play Osu!","cf:235B"],["Moving Robots","cses:1726"],["Inversion Probability","cses:1728"]]],
    ["Probability DP", [["Dice Probability","cses:1725"],["Ilya and Escalator","cf:518D"],["Coins (AtCoder)","ac:dp_i"],["Knight Probability in Chessboard","lc:knight-probability-in-chessboard"]]],
    ["Expected steps (solve recurrence)", [["Sushi (AtCoder)","ac:dp_j"],["Beautiful Mirrors","cf:1265E"],["Candy Lottery","cses:1727"]]],
  ]},
  { name: "Fast exponentiation", note: "✅ binpow.cpp", patterns: [
    ["Binary exponentiation", [["Exponentiation","cses:1095"],["Exponentiation II","cses:1712"]]],
  ]},
  { name: "Euler's totient, divisor functions", note: "🟡 harmonic.cpp covers divisor counting; totient missing", patterns: [
    ["Totient", [["Same GCDs","cf:1295D"]]],
    ["Harmonic-sum divisor tricks", [["Sum of Divisors","cses:1082"],["Divisor Analysis","cses:2182"]]],
  ]},
  { name: "Inclusion-exclusion principle", patterns: [
    ["Count multiples of a set", [["Prime Multiples","cses:2185"]]],
    ["Möbius-style coprime counting", [["Counting Coprime Pairs","cses:2417"],["Mike and Foam","cf:547C"]]],
    ["Upper bounds in stars & bars", [["Devu and Flowers","cf:451E"]]],
  ]},
  { name: "Game theory basics (bonus)", patterns: [
    ["Win/lose DP & Nim", [["Stones (AtCoder)","ac:dp_k"],["Stick Game","cses:1729"],["Nim Game I","cses:1730"]]],
  ]},
  { name: "Counting via complement", level: "master", patterns: [
    ["Count the bad ones instead", [["Cyclic Permutations","cf:1391C"]]],
  ]},
  { name: "Expected value mod p", level: "master", patterns: [
    ["Expectation with modular inverses", [["Beautiful Mirrors with queries","cf:1264C"],["Tree Array","cf:1540B"]]],
  ]},
  { name: "Sprague-Grundy game theory", level: "master", patterns: [
    ["Nim variants", [["Nim Game II","cses:1098"],["Stair Game","cses:1099"]]],
    ["Grundy numbers", [["Grundy's Game","cses:2207"],["Lieges of Legendre","cf:603C"]]],
  ]},
  { name: "Chinese remainder theorem", level: "master", patterns: [
    ["CRT reasoning", [["Remainders Game","cf:687B"]]],
  ]},
  { name: "Catalan numbers, ballot problems", level: "master", patterns: [
    ["Bracket counting", [["Bracket Sequences I","cses:2064"],["Bracket Sequences II","cses:2187"]]],
  ]},
 ]},

 { section: "Strings", topics: [
  { name: "String hashing (polynomial rolling hash)", patterns: [
    ["Distinct substrings", [["Good Substrings","cf:271D"]]],
    ["Hash + binary search", [["Longest Duplicate Substring","lc:longest-duplicate-substring"]]],
    ["Palindromes via forward/backward hash", [["Palindrome Degree","cf:7D"]]],
  ]},
  { name: "KMP algorithm", note: "✅ KMP.cpp", patterns: [
    ["Pattern matching", [["String Matching","cses:1753"],["Repeated String Match","lc:repeated-string-match"]]],
    ["Prefix function: borders / periods", [["Finding Borders","cses:1732"],["Longest Happy Prefix","lc:longest-happy-prefix"],["Shortest Palindrome","lc:shortest-palindrome"]]],
    ["Overlap merging", [["Compress Words","cf:1200E"]]],
    ["KMP automaton + DP", [["Required Substring","cses:1112"]]],
  ]},
  { name: "Z-function", patterns: [
    ["Periods / prefix matches", [["Finding Periods","cses:1733"],["Sum of Scores of Built Strings","lc:sum-of-scores-of-built-strings"]]],
    ["Prefix = suffix = inside", [["Password","cf:126B"],["Prefixes and Suffixes","cf:432D"]]],
  ]},
  { name: "Trie for strings", note: "✅ trie.cpp", patterns: [
    ["Trie + DP", [["Word Combinations","cses:1731"]]],
    ["Trie search / backtracking", [["Implement Trie","lc:implement-trie-prefix-tree"],["Word Search II","lc:word-search-ii"]]],
  ]},
  { name: "Manacher's algorithm (light exposure)", patterns: [
    ["Longest / all palindromes", [["Longest Palindrome","cses:1111"],["Longest Palindromic Substring","lc:longest-palindromic-substring"],["Palindromic Substrings","lc:palindromic-substrings"]]],
    ["Palindromic prefix after trimming", [["Prefix-Suffix Palindrome (Hard)","cf:1326D2"]]],
  ]},
  { name: "Aho-Corasick (light exposure)", level: "master", patterns: [
    ["Many patterns at once", [["Finding Patterns","cses:2102"],["Counting Patterns","cses:2103"],["Pattern Positions","cses:2104"],["Frequency of String","cf:963D"]]],
  ]},
  { name: "Suffix array (light exposure)", level: "master", patterns: [
    ["Learn it", [["Codeforces EDU: Suffix Array","https://codeforces.com/edu/course/2"]]],
    ["SA + LCP", [["Distinct Substrings","cses:2105"],["Repeating Substring","cses:2106"],["Substring Order I","cses:2108"]]],
  ]},
 ]},

 { section: "Greedy", topics: [
  { name: "Interval scheduling, interval merging", patterns: [
    ["Max non-overlapping (sort by end)", [["Movie Festival","cses:1629"],["Non-overlapping Intervals","lc:non-overlapping-intervals"],["Minimum Arrows to Burst Balloons","lc:minimum-number-of-arrows-to-burst-balloons"]]],
    ["Sweep line (count overlaps)", [["Restaurant Customers","cses:1619"],["Room Allocation","cses:1164"],["Meeting / My Calendar III","lc:my-calendar-iii"]]],
    ["Merge intervals", [["Merge Intervals","lc:merge-intervals"]]],
    ["Multiple machines / heap", [["Movie Festival II","cses:1632"],["Maximum Number of Events","lc:maximum-number-of-events-that-can-be-attended"]]],
    ["Nested intervals", [["Nested Ranges Check","cses:2168"]]],
  ]},
  { name: "Exchange argument style greedy", patterns: [
    ["Sort by a key you prove", [["Tasks and Deadlines","cses:1630"],["Reading Books","cses:1631"],["Queue Reconstruction by Height","lc:queue-reconstruction-by-height"]]],
    ["Prefix-sum greedy", [["Missing Coin Sum","cses:2183"],["Gas Station","lc:gas-station"]]],
    ["Two-pass greedy", [["Candy","lc:candy"]]],
  ]},
 ]},

 { section: "Other Core Techniques", topics: [
  { name: "Binary search on answer", patterns: [
    ["Minimize the maximum", [["Array Division","cses:1085"],["Split Array Largest Sum","lc:split-array-largest-sum"],["Capacity to Ship Packages","lc:capacity-to-ship-packages-within-d-days"]]],
    ["Maximize the minimum", [["Magnetic Force Between Two Balls","lc:magnetic-force-between-two-balls"]]],
  ]},
  { name: "Two-pointer / sliding window optimization", patterns: [
    ["Window with multiset", [["Sliding Median","cses:1076"],["Sliding Window Median","lc:sliding-window-median"]]],
    ["Find all anagram windows", [["Find All Anagrams in a String","lc:find-all-anagrams-in-a-string"]]],
  ]},
  { name: "Coordinate compression", note: "✅ coordinate_cmp.cpp", patterns: [
    ["Compress then BIT / segtree", [["Salary Queries","cses:1144"],["Petya and Array","cf:1042D"],["Nested Ranges Count","cses:2169"]]],
  ]},
  { name: "Meet in the middle", patterns: [
    ["Split, enumerate halves, combine", [["Meet in the Middle","cses:1628"],["Maximum Subsequence","cf:888E"],["Closest Subsequence Sum","lc:closest-subsequence-sum"],["Partition Array to Minimize Sum Difference","lc:partition-array-into-two-arrays-to-minimize-sum-difference"]]],
  ]},
  { name: "Divide and conquer (general paradigm)", patterns: [
    ["Recursive split by structure", [["Painting Fence","cf:448C"],["a-Good String","cf:1385D"]]],
    ["Merge-sort counting", [["Reverse Pairs","lc:reverse-pairs"],["Count of Range Sum","lc:count-of-range-sum"]]],
    ["Complete search / recursion", [["Apple Division","cses:1623"],["Chessboard and Queens","cses:1624"],["Tower of Hanoi","cses:2165"]]],
  ]},
  { name: "Amortized complexity (stacks/queues/DSU)", patterns: [
    ["Each element pushed/popped once", [["Online Stock Span","lc:online-stock-span"],["Remove K Digits","lc:remove-k-digits"],["132 Pattern","lc:132-pattern"]]],
  ]},
  { name: "Ternary search", level: "master", patterns: [
    ["Unimodal function", [["Weakness and Poorness","cf:578C"],["Devu and his Brother","cf:439D"]]],
  ]},
  { name: "Sweep line with events", level: "master", patterns: [
    ["Sort events, sweep", [["Covered Points Count","cf:1000C"],["Rescue Nibel!","cf:1420D"],["The Skyline Problem","lc:the-skyline-problem"]]],
    ["Sweep + BIT", [["Intersection Points","cses:1740"]]],
  ]},
  { name: "Geometry basics (cross product)", level: "master", patterns: [
    ["Orientation / intersection", [["Point Location Test","cses:2189"],["Line Segment Intersection","cses:2190"]]],
    ["Polygons", [["Polygon Area","cses:2191"],["Point in Polygon","cses:2192"],["Convex Hull","cses:2195"]]],
  ]},
 ]},
 { section: "Bits", topics: [
  { name: "XOR properties, building the answer bit by bit", level: "master", patterns: [
    ["XOR / sum identities", [["Ehab the Xorcist","cf:1325D"],["XOR-gun","cf:1415D"]]],
    ["Decide bits from high to low", [["XOR Inverse","cf:1416C"]]],
    ["Bit tricks in interactive", [["Take a Guess","cf:1556D"]]],
  ]},
  { name: "XOR basis (linear basis)", level: "master", patterns: [
    ["Insert into basis / max XOR", [["Mahmoud and Ehab and yet another xor task","cf:959F"],["(Zero XOR Subset)-less","cf:1101G"]]],
    ["Cycle XORs in graphs", [["Shortest Path Problem?","cf:845G"]]],
    ["Basis over ranges", [["Ivan and Burgers","cf:1100F"]]],
  ]},
 ]},

 { section: "Problem-Solving Skills", topics: [
  { name: "Constructive algorithms", level: "master", patterns: [
    ["Build it by hand, find the pattern", [["Special Permutation","cf:1352G"],["Constructing the Array","cf:1353D"],["Sage's Birthday (hard)","cf:1419D2"],["k-LCM (easy)","cf:1497C1"]]],
  ]},
  { name: "Invariants and parity", level: "master", patterns: [
    ["What never changes?", [["Element Extermination","cf:1375C"],["Pokémon Army (easy)","cf:1420C1"],["Circle Game","cf:1451D"]]],
  ]},
  { name: "Contribution technique", level: "master", patterns: [
    ["How many subarrays/pairs does each element affect?", [["Imbalanced Array","cf:817D"],["Sum of Subarray Ranges","lc:sum-of-subarray-ranges"],["Count Unique Characters of All Substrings","lc:count-unique-characters-of-all-substrings-of-a-given-string"],["Sum of Total Strength of Wizards","lc:sum-of-total-strength-of-wizards"]]],
  ]},
  { name: "Interactive problems", level: "master", patterns: [
    ["Binary search with queries", [["Guess the K-th Zero (Easy)","cf:1520F1"],["Interview","cf:1807E"]]],
    ["Deduce from few queries", [["Bear and Prime 100","cf:679A"],["Lost Numbers","cf:1167B"]]],
  ]},
  { name: "MEX problems", level: "master", patterns: [
    ["MEX reasoning", [["Ehab and Prefix MEXs","cf:1364C"],["Replace by MEX","cf:1375D"],["Meximum Array","cf:1629C"]]],
    ["MEX of all subarrays", [["Complicated Computations","cf:1436E"]]],
  ]},
 ]},
];

const SRC: Record<string, (id: string) => [string, string]> = {
  cses: (id) => ["CSES", `https://cses.fi/problemset/task/${id}`],
  cf: (id) => {
    const m = id.match(/^(\d+)(\w+)$/)!;
    return ["CF", `https://codeforces.com/problemset/problem/${m[1]}/${m[2]}`];
  },
  lc: (id) => ["LC", `https://leetcode.com/problems/${id}/`],
  ac: (id) => ["AtCoder", `https://atcoder.jp/contests/dp/tasks/${id}`],
};

export function link(ref: string): [source: string, url: string] {
  if (ref.startsWith("http")) {
    const host = new URL(ref).hostname;
    return [host.includes("spoj") ? "SPOJ" : host.includes("atcoder") ? "AtCoder" : ref.includes("/edu/") ? "EDU" : "Blog", ref];
  }
  const i = ref.indexOf(":");
  return SRC[ref.slice(0, i)](ref.slice(i + 1));
}
