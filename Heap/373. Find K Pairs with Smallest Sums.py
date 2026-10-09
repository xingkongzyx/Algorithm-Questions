""" 
? 非常好的讲解: https://leetcode.cn/problems/find-k-pairs-with-smallest-sums/solutions/2286318/jiang-qing-chu-wei-shi-yao-yi-kai-shi-ya-i0dj/
 """

class SolutionBruteForce:
    def kSmallestPairs(self, a: List[int], b: List[int], k: int) -> List[List[int]]:
        import heapq
        vis = {(0, 0)}
        h = [(a[0]+b[0], 0, 0)]
        ans = []
        for _ in range(k):
            _, i, j = heapq.heappop(h)
            ans.append([a[i], b[j]])
            if i+1 < len(a) and (i+1, j) not in vis:
                vis.add((i+1, j))
                heapq.heappush(h, (a[i+1]+b[j], i+1, j))
            if j+1 < len(b) and (i, j+1) not in vis:
                vis.add((i, j+1))
                heapq.heappush(h, (a[i]+b[j+1], i, j+1))
        return ans

class Solution:
    def kSmallestPairs(
        self, nums1: list[int], nums2: list[int], k: int
    ) -> list[list[int]]:
        # (a, b) -> (a + 1, b) (a, b + 1) -> (a + 1, b + 1)
        # (a, b) -> (a, b + 1) (0, 0) (0, 1) (0, 2)
        # (1, 0) (2, 0)

        import heapq

        arr = []
        for i in range(min(len(nums1), k)):
            arr.append((nums1[i] + nums2[0], i, 0))

        print(arr)

        ans = []

        while len(ans) < k:
            _, nums1Idx, nums2Idx = heapq.heappop(arr)
            ans.append([nums1[nums1Idx], nums2[nums2Idx]])

            if nums2Idx + 1 < len(nums2):
                heapq.heappush(
                    arr, (nums1[nums1Idx] + nums2[nums2Idx + 1], nums1Idx, nums2Idx + 1)
                )

        return ans
