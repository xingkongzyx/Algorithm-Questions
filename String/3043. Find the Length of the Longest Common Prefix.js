/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
var longestCommonPrefix = function (arr1, arr2) {
    // prefixSet 用来保存 arr2 中所有数字的所有前缀
    //
    // 例如：
    // arr2 = [12345]
    //
    // 那么我们会把：
    // 12345、1234、123、12、1
    // 全部加入 prefixSet
    const prefixSet = new Set();

    // 1. 预处理 arr2
    // 把 arr2 中每个数字的所有前缀存入哈希集合
    for (let num of arr2) {
        let temp = num;

        // 不断删除最后一位
        //
        // 例如：
        // 12345 -> 1234 -> 123 -> 12 -> 1
        //
        // Math.floor(temp / 10)
        // 相当于把整数最后一位删除
        while (temp > 0) {
            prefixSet.add(temp);

            temp = Math.floor(temp / 10);
        }
    }

    // ans 表示目前找到的最长公共前缀长度
    let ans = 0;

    // 2. 枚举 arr1 中的每一个数字
    for (let num of arr1) {
        let temp = num;

        // -----------------------------
        // 第一步：计算当前数字 num 的位数
        // -----------------------------
        //
        // 例如：
        // num = 12345
        //
        // 经过下面循环之后：
        // len = 5
        let len = 0;

        while (temp > 0) {
            len++;

            temp = Math.floor(temp / 10);
        }

        // 上面计算位数时已经把 temp 除成了 0
        // 所以这里重新恢复为原来的 num
        temp = num;

        // -----------------------------
        // 第二步：从最长前缀开始枚举
        // -----------------------------
        //
        // 例如：
        // num = 12345
        //
        // 枚举顺序：
        //
        // temp = 12345, len = 5
        // temp = 1234,  len = 4
        // temp = 123,   len = 3
        // temp = 12,    len = 2
        // temp = 1,     len = 1
        //
        // 也就是说：
        // temp 表示当前前缀
        // len  表示当前前缀的长度
        while (temp > 0) {
            // 如果当前前缀出现在 prefixSet 中
            // 说明 arr2 中至少存在一个数字
            // 也拥有这个前缀
            if (prefixSet.has(temp)) {
                // 当前公共前缀长度就是 len
                ans = Math.max(ans, len);

                // 因为我们是按照：
                // 最长前缀 -> 最短前缀
                // 的顺序枚举的
                //
                // 所以第一次匹配成功时，
                // 当前 len 就已经是这个 num
                // 能得到的最长公共前缀长度
                //
                // 后面更短的前缀没有必要继续检查
                break;
            }

            // 删除当前数字最后一位
            //
            // 例如：
            // 12345 -> 1234
            temp = Math.floor(temp / 10);

            // 因为删掉了一位
            // 所以当前前缀长度也要同步减 1
            //
            // 例如：
            // 12345 长度 5
            // 1234  长度 4
            len--;
        }
    }

    // 返回两个数组中能够找到的
    // 最长公共前缀长度
    return ans;
};
