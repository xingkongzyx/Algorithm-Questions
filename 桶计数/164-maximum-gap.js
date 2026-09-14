/**
 * LeetCode 164. Maximum Gap（最大间距）
 * ---------------------------------------------------------------------------
 * 题目：
 *   给定一个未排序的数组 nums，返回其排序后【相邻元素之间的最大差值】。
 *   如果数组元素个数小于 2，返回 0。
 *   要求：时间复杂度和空间复杂度都必须是 O(n)。
 *
 * ---------------------------------------------------------------------------
 * 为什么不能直接排序？
 *   最直接的做法是：排序 -> 遍历相邻差 -> 取最大。逻辑完全正确，
 *   但排序是 O(n log n)，不满足题目要求的 O(n)。所以必须换思路 —— 用【桶】。
 *
 * ---------------------------------------------------------------------------
 * 核心策略：
 *   设计一种分桶，让【答案绝对不会落在桶内部，只会落在桶与桶之间】。
 *   这样每个桶就不必存下所有元素，也不必对桶内排序，只需记录桶内的
 *   最小值 min 和最大值 max 两个数即可。
 *
 * ---------------------------------------------------------------------------
 * 鸽巢原理（整道题的灵魂）：
 *   设数组有 n 个数，最小值 minVal，最大值 maxVal。
 *
 *   1) 排序后，n 个数之间有 (n-1) 个"相邻间隔"，它们相加正好等于总跨度：
 *          (b-a) + (c-b) + (d-c) + ... = maxVal - minVal
 *      （中间项两两抵消，只剩 maxVal - minVal）。
 *
 *   2) 既然 (n-1) 个间隔加起来等于 (maxVal - minVal)，那么其中最大的一个
 *      间隔（也就是答案）一定 >= 它们的平均值：
 *          答案 >= (maxVal - minVal) / (n - 1)
 *
 *   3) 把这个"平均间隔"定为桶宽 gap：
 *          gap = ceil((maxVal - minVal) / (n - 1))
 *      于是：
 *          桶内任意两数之差 <= gap   （桶就这么宽）
 *          答案（最大间隔）      >= gap   （上面证过的下界）
 *      对比可知：答案绝不可能是"桶内两数之差"，只能是"跨桶之差"。
 *
 *   => 结论：桶内的差可以完全忽略。答案 = 某个桶的 max 到
 *            【下一个非空桶】的 min 之间的差。每个桶只需存 min / max。
 *
 * ---------------------------------------------------------------------------
 * 关键公式：
 *   桶宽   gap        = ceil((maxVal - minVal) / (n - 1))
 *                       —— (n-1) 是"相邻间隔的个数"，不是桶的个数。
 *   桶数量 bucketCount = floor((maxVal - minVal) / gap) + 1
 *                       —— +1 是为了同时装下 minVal 和 maxVal 两个端点。
 *   落桶   bucketIdx   = floor((num - minVal) / gap)
 *                       —— 先平移到从 0 起，再看落在第几个桶宽里。
 *
 * ---------------------------------------------------------------------------
 * 最容易踩的坑：跨越"连续空桶"
 *   由于存在空桶，上一个非空桶不一定是 i-1，可能中间隔着好几个空桶。
 *   所以【不能写死回看 budArr[i-1]】，必须用一个变量 prevMax 滚动记录
 *   "最近一个非空桶的 max"，遇到空桶用 continue 跳过、prevMax 保持不变，
 *   从而自然地"跨过"空桶。否则空桶的 max = -Infinity 会污染结果为 Infinity。
 *
 * ---------------------------------------------------------------------------
 * 复杂度：
 *   时间 O(n)：求 min/max、入桶、扫桶都是线性，全程无排序。
 *   空间 O(n)：桶的数量约为 n，每个桶只存两个数。
 * ---------------------------------------------------------------------------
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumGap = function (nums) {
    // 少于两个元素，不存在"相邻差"，返回 0
    if (nums.length < 2) return 0;

    const minVal = Math.min(...nums);
    const maxVal = Math.max(...nums);

    // 所有元素相同，最大差为 0（同时避免后面 gap 为 0 导致除零）
    if (minVal === maxVal) return 0;

    const len = nums.length;

    // 桶宽 = 平均间隔，向上取整保证 gap >= 1 且为整数
    const gap = Math.ceil((maxVal - minVal) / (len - 1));

    // 桶数量 = 值域切成几段 + 1（+1 为了装下 minVal 和 maxVal 两个端点）
    const bucketCount = Math.floor((maxVal - minVal) / gap) + 1;

    // 每个桶只记 [min, max]；用 [Infinity, -Infinity] 表示空桶
    const budArr = new Array(bucketCount);
    for (let i = 0; i < bucketCount; i++) {
        budArr[i] = [Infinity, -Infinity];
    }

    // 入桶：每个元素只更新它所属桶的 min / max
    for (let i = 0; i < nums.length; i++) {
        const num = nums[i];
        // 注意：这里用算出来的 budIdx，而不是循环变量 i（常见手滑点）
        const budIdx = Math.floor((num - minVal) / gap);
        budArr[budIdx][0] = Math.min(num, budArr[budIdx][0]);
        budArr[budIdx][1] = Math.max(num, budArr[budIdx][1]);
    }

    // 扫桶：答案 = 当前非空桶的 min - 上一个非空桶的 max
    let res = 0;
    let prevMax = minVal; // 用变量滚动记录"上一个非空桶的 max"，从 minVal 起步
    for (let i = 0; i < budArr.length; i++) {
        // 空桶跳过，prevMax 保持不变 —— 从而正确地跨越连续空桶
        if (budArr[i][0] === Infinity) continue;
        res = Math.max(res, budArr[i][0] - prevMax);
        prevMax = budArr[i][1];
    }

    return res;
};

// ---------------------------------------------------------------------------
// 测试用例：含"中间空桶"，专门用来暴露"跨越空桶"的 bug
//   nums = [1, 2, 3, 100]
//   gap = ceil(99 / 3) = 33，bucketCount = floor(99/33) + 1 = 4
//   桶0: [1,3]  桶1: 空  桶2: 空  桶3: [100,100]
//   正确答案 = 100 - 3 = 97
// ---------------------------------------------------------------------------
console.log(maximumGap([1, 2, 3, 100])); // 期望输出 97
console.log(maximumGap([3, 6, 9, 1]));   // 期望输出 3
console.log(maximumGap([1]));            // 期望输出 0

module.exports = maximumGap;
