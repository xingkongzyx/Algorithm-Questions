class Solution:
    def findLonely(self, nums: List[int]) -> List[int]:
        from collections import defaultdict
        record = defaultdict(int)
        
        for num in nums:
            record[num] += 1
        res = []
        
        for num in nums:
            plusOne = num + 1
            minusOne = num - 1

            if record[num] == 1 and plusOne not in record and minusOne not in record:
                res.append(num)

        return res
