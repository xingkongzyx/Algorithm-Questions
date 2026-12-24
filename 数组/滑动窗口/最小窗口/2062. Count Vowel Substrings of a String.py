# LeetCode 2062. 统计字符串中的元音子字符串（Easy）
# 不定长滑动窗口：最小窗口型（合法时收缩），统计子字符串个数。
# 时间复杂度 O(n)，空间复杂度 O(1)。

from collections import defaultdict


class Solution:
    def countVowelSubstrings(self, word: str) -> int:
        left = 0
        right = 0
        valid = 0  # 合法子字符串总数
        record = defaultdict(int)
        start = left  # 当前连续元音区间的起点

        while right < len(word):
            rightChar = word[right]

            # 遇到辅音，之前的合法左端点失效，重置窗口。
            if rightChar not in "aeiou":
                start = left = right + 1
                record.clear()
                right += 1
                continue

            record[rightChar] += 1

            # 包含全部五种元音时，收缩窗口，寻找更多合法左端点。
            while len(record) == 5:
                leftChar = word[left]
                record[leftChar] -= 1

                # 删除计数为 0 的键，保证字典长度代表元音种类数。
                if record[leftChar] == 0:
                    del record[leftChar]
                left += 1

            # 收缩结束后，合法左端点为 [start, left - 1]。
            # 之前合法的左端点在加入新元音后依然合法。
            # left - start 是以当前 right 结尾的合法子串数量。
            # 例如 aaeiou：start = 0, left = 2，共 2 个合法子串。
            valid += left - start
            right += 1

        return valid
