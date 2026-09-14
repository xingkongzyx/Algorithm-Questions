/**
 * LeetCode 692. Top K Frequent Words（前 K 个高频单词）
 * ---------------------------------------------------------------------------
 * 题目：
 *   给定单词列表 words 和整数 k，返回出现频率前 k 高的单词。
 *   排序规则：
 *     1) 频率高的在前；
 *     2) 频率相同时，按【字典序升序】排列。
 *
 * ---------------------------------------------------------------------------
 * 核心思路：频率桶 + 桶内排序（是 347 的变体）
 *   1) 用 map 统计每个单词出现次数，同时记录最大频率 maxFreq。
 *   2) 把"频率"当作桶下标：buckets[f] = 出现了 f 次的单词列表。
 *   3) 从高频桶往低频桶倒序扫描 —— 保证"频率高的先出"。
 *   4) 由于同频要求字典序升序，对【每个桶内部】做一次字典序升序排序，
 *      再依次取出。凑够 k 个立即返回。
 *
 *   与 347 的关键区别：347 同频顺序不限，692 同频必须字典序 ->
 *   多了"桶内排序"这一步。
 *
 * ---------------------------------------------------------------------------
 * 复杂度：
 *   时间 O(n log n)：最坏情况所有单词同频，全挤在一个桶，桶内排序退化为
 *                    对 n 个词整体排序。因此本题因排序需求，天然做不到纯 O(n)。
 *   空间 O(n)。
 *
 *   面试对照：更"标准"的解法是小顶堆（自定义比较：频率小的先出堆，
 *   频率相同则字典序大的先出堆），时间 O(n log k)，k 远小于 n 时更优。
 * ---------------------------------------------------------------------------
 */

/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
var topKFrequent = function (words, k) {
    // 1) 统计频率，并记录最大频率（用它决定桶数量，比 words.length 更省）
    const map = new Map();
    let maxFreq = 1;
    for (const word of words) {
        const freq = (map.get(word) || 0) + 1;
        map.set(word, freq);
        maxFreq = Math.max(maxFreq, freq);
    }

    // 2) 频率范围 [1, maxFreq]，开 maxFreq+1 个桶
    const buckets = new Array(maxFreq + 1);
    for (let i = 0; i < buckets.length; i++) {
        buckets[i] = [];
    }

    // 每个单词放入其频率对应的桶
    for (const [word, freq] of map) {
        buckets[freq].push(word);
    }

    // 3) 从高频往低频扫；4) 桶内按字典序升序排序后依次取出
    const res = [];
    for (let i = buckets.length - 1; i >= 0; i--) {
        buckets[i].sort(); // 默认字符串字典序升序，正好满足"同频字典序小的在前"
        for (const word of buckets[i]) {
            res.push(word);
            if (res.length === k) return res;
        }
    }
    return res; // 防御性返回
};

// ---------------------------------------------------------------------------
// 测试
// ---------------------------------------------------------------------------
console.log(topKFrequent(["i", "love", "leetcode", "i", "love", "coding"], 2));
// 期望 ["i", "love"]（i、love 同为 2 次，字典序 i < love）

console.log(
    topKFrequent(
        ["the", "day", "is", "sunny", "the", "the", "the", "sunny", "is", "is"],
        4
    )
);
// 期望 ["the", "is", "sunny", "day"]

module.exports = topKFrequent;
