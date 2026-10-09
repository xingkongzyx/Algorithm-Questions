class Solution:
    def maximumSubarraySum(self, nums: List[int], k: int) -> int:
        window = {}
        left = 0
        right = 0
        curSum = 0
        maxSum = 0

        while right < len(nums):
            if nums[right] not in window:
                window[nums[right]] = 0
            window[nums[right]] += 1

            curSum += nums[right]

            if right - left + 1 == k:
                if len(window) == k:
                    maxSum = max(curSum, maxSum)
                
                window[nums[left]] -= 1
                if window[nums[left]] == 0:
                    del window[nums[left]]
                curSum -= nums[left]
                left += 1
            
            right += 1
        
        return maxSum