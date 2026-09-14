/**
 * 3413. Maximum Coins From K Consecutive Bags
 * https://leetcode.com/problems/maximum-coins-from-k-consecutive-bags/
 *
 * ============================ 题目 ============================
 * coins[i] = [l, r, c]：坐标 [l, r] 上每个整数点的价值都是 c，各段互不重叠。
 * 选一个长度为 k 的连续区间（k 个连续坐标点），使覆盖到的金币总和最大。
 * 难点：坐标可到 1e9，不能展开成数组逐点计算。
 *
 * ==================== 形象理解：一条马路收金币 ====================
 * 把坐标想成一条马路，每段 [l,r,c] 是一条「金币带」，带内每格单价恒为 c。
 * 例：coins = [[1,3,2],[5,6,4],[8,10,1]], k = 4
 *
 *   坐标:  1  2  3  4  5  6  7  8  9  10
 *   金币:  2  2  2  .  4  4  .  1  1  1
 *         └─段0─┘    └段1┘    └──段2──┘
 *          每格2      每格4      每格1
 *          整段6      整段8      整段3
 *
 * 拿一个长度 k=4 的「框」框住连续 4 格，让框内金币最多。
 *
 * ---------- 关键结论：最优的框，一定有一端贴着某条带子的边界 ----------
 * 框整体右移一格：左边缘吐出一格(损失单价 L)，右边缘吃进一格(得到单价 R)。
 * 净变化 = R - L。在「不碰任何带子边界」的一段滑动区间里，左右边缘各自扫过的
 * 格子都在同一条带子内，单价不变 => R-L 是常数 => 收益随位置是直线。
 * 直线的最大值只可能在端点取到，端点就是带子的边界。
 * 所以：把框朝「不亏」的方向一直推，总能推到某条带子边界且钱不减少。
 * => 只需枚举「左端贴各段开头」和「右端贴各段结尾」这 O(n) 个位置。
 *
 * ---------- 双指针 + 整段加减（稀疏前缀和思想） ----------
 * left  : 慢指针，框左边缘贴着 coins[left] 这段的开头。
 * right : 快指针，凡「整条完全在框内」的带子就收进 sum，直到探到探出框外的带子停下。
 * sum   : 钱袋，维护下标区间 [left, right) 里完整段的总价值（左闭右开）。
 * extra : 停下时 right 恰好指着被框右边缘切开的那条带子，单独算露在框内的零头。
 * 框值 = sum + extra。
 * left 前进时，coins[left] 离开框，从 sum 里减掉它 => sum 变成 [left+1, right) 的和。
 * right 因 coins 已排序、winR 单调增，只前进不回退 => 整体 O(n)。
 *
 * 复杂度：排序 O(n log n) 主导，扫描 O(n)，额外空间 O(1)。
 * 对比逐点展开的 O(maxCoord)（坐标 1e9 时不可行），这是从爆内存到毫秒级的差别。
 * =============================================================
 */

var maximumCoins = function (coins, k) {
    coins.sort((a, b) => a[0] - b[0]);
    const n = coins.length;
    let ans = 0;

    // 情况一：框左端贴着某段开头 coins[left][0]，向右扩展 k 格 -> 框 = [L, L+k-1]
    let right = 0, sum = 0;
    for (let left = 0; left < n; left++) {
        const winR = coins[left][0] + k - 1;            // 框右边界
        // 把所有「整条完全在框内」的带子收进钱袋
        while (right < n && coins[right][1] <= winR) {
            sum += (coins[right][1] - coins[right][0] + 1) * coins[right][2];
            right++;
        }
        // right 现指着被框右边缘切开的带子，算露在框内的零头
        let extra = 0;
        if (right < n && coins[right][0] <= winR) {
            extra = (winR - coins[right][0] + 1) * coins[right][2];
        }
        ans = Math.max(ans, sum + extra);
        // left 前进，coins[left] 离开框，从钱袋里退掉它
        sum -= (coins[left][1] - coins[left][0] + 1) * coins[left][2];
    }

    // 情况二：框右端贴着某段结尾 coins[leftIdx][1]，向左扩展 k 格 -> 框 = [winL, R]
    right = n - 1; sum = 0;
    for (let leftIdx = n - 1; leftIdx >= 0; leftIdx--) {
        const winL = coins[leftIdx][1] - k + 1;         // 框左边界
        while (right >= 0 && coins[right][0] >= winL) {  // 段左端 >= winL -> 整条在框内
            sum += (coins[right][1] - coins[right][0] + 1) * coins[right][2];
            right--;
        }
        let extra = 0;
        if (right >= 0 && coins[right][1] >= winL) {     // 段右端伸进框 -> 部分覆盖
            extra = (coins[right][1] - winL + 1) * coins[right][2];
        }
        ans = Math.max(ans, sum + extra);
        sum -= (coins[leftIdx][1] - coins[leftIdx][0] + 1) * coins[leftIdx][2];
    }

    return ans;
};

// ============================ 测试 ============================
function assertEq(got, expect, name) {
    const ok = got === expect;
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}  got=${got} expect=${expect}`);
}

// 基本例子：最优框 [3,6] = 坐标3(段0,2) + 坐标5,6(段1,4+4) = 2+8 = 10
// （注意最优是右端贴段1结尾坐标6，由情况二找到，不是左端贴段开头）
assertEq(maximumCoins([[1, 3, 2], [5, 6, 4], [8, 10, 1]], 4), 10, "基本例子");
// LeetCode 官方示例1
assertEq(maximumCoins([[8, 10, 1], [1, 3, 2], [5, 6, 4]], 4), 10, "官方示例1");
// LeetCode 官方示例2 单段
assertEq(maximumCoins([[1, 10, 3]], 2), 6, "官方示例2 单段");
// k 大于整个坐标跨度：框能盖住全部金币
assertEq(maximumCoins([[1, 3, 2], [5, 6, 4]], 100), 3 * 2 + 2 * 4, "k超大盖全部");
// 单段，k 小于段长
assertEq(maximumCoins([[2, 100, 5]], 3), 15, "单段k小于段长");
// 段之间有空隙，最优框跨空隙不划算
assertEq(maximumCoins([[1, 2, 10], [100, 101, 1]], 2), 20, "空隙隔断");
