/**
 * LeetCode 451. Sort Characters By Frequency（根据字符出现频率排序）
 * ---------------------------------------------------------------------------
 * 题目：
 *   给定一个字符串 s，按字符出现【频率降序】重新排列字符串并返回。
 *   相同频率的字符相对顺序不限。例如 "tree" -> "eert"（e 出现 2 次排前）。
 *
 * ---------------------------------------------------------------------------
 * 核心思路：频率桶 + 重复展开（是 347 的变体）
 *   1) 用 map 统计每个字符的出现次数。
 *   2) 字符的频率一定落在 [1, n] 区间（n = 字符串长度），频率有界，
 *      于是把"频率"当作桶下标：buckets[f] = 出现了 f 次的字符列表。
 *   3) 从高频桶往低频桶倒序扫描，把每个字符【重复 f 次】拼进结果。
 *      —— 与 347 的唯一区别：347 每个元素只输出一次，451 要输出 f 次。
 *
 *   实现"重复 f 次"有两种等价写法：
 *     a) 入桶时就把字符 push 进桶 f 次；
 *     b) 桶内只 push 一次，输出阶段用 char.repeat(f) 展开（本文件采用）。
 *        写法 b 更能体现桶思想：桶的下标 i 本身就携带了频率信息。
 *
 * ---------------------------------------------------------------------------
 * 复杂度：
 *   时间 O(n)：统计、入桶、拼接总字符数 = n，全程无排序。
 *   空间 O(n)。
 * ---------------------------------------------------------------------------
 */

/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function (s) {
    // 1) 统计每个字符出现次数
    const map = new Map();
    for (const ch of s) {
        map.set(ch, (map.get(ch) || 0) + 1);
    }

    // 2) 频率范围 [1, n]，开 n+1 个桶
    const buckets = new Array(s.length + 1);
    for (let i = 0; i < buckets.length; i++) {
        buckets[i] = [];
    }

    // 每个字符只放一次，桶下标 = 该字符的频率
    for (const [ch, freq] of map) {
        buckets[freq].push(ch);
    }

    // 3) 从高频往低频扫，用桶下标 i 作为重复次数展开字符
    const res = [];
    for (let i = buckets.length - 1; i >= 0; i--) {
        for (const ch of buckets[i]) {
            res.push(ch.repeat(i)); // 桶下标 i 就是频率，直接重复 i 次
        }
    }
    return res.join("");
};

// ---------------------------------------------------------------------------
// 测试
// ---------------------------------------------------------------------------
console.log(frequencySort("tree"));   // 期望 "eert" 或 "eetr"（e 在前即可）
console.log(frequencySort("cccaaa")); // 期望 "cccaaa" 或 "aaaccc"
console.log(frequencySort("Aabb"));   // 期望 "bbAa" 或 "bbaA"

module.exports = frequencySort;
