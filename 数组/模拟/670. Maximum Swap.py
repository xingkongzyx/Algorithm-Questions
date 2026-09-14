""" 
https://leetcode.cn/problems/maximum-swap/solutions/2614470/yi-ci-bian-li-jian-ji-xie-fa-pythonjavac-c9b1
 """
class Solution:
    def maximumSwap(self, num: int) -> int:
        numStrArr = list(str(num))
        maxIdx = len(numStrArr) - 1
        p = -1
        q = -1
        for i in range(len(numStrArr) - 1, -1, -1):
            if numStrArr[i] > numStrArr[maxIdx]:
                maxIdx = i
            elif numStrArr[i] < numStrArr[maxIdx]:
                p = i
                q = maxIdx
        
        if p == -1:
            return num
        numStrArr[p], numStrArr[q] = numStrArr[q], numStrArr[p]
        return int("".join(numStrArr))