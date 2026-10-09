
"""
? https://www.youtube.com/watch?v=kPsDTGcrzGM&t=468s

Dijkstra 算法（最大堆）
时间复杂度: O(E * logV), O(E * logE) 也正确
空间复杂度: O(V + E)
"""

class Solution:
    def maxProbability(
        self,
        n: int,
        edges: List[List[int]],
        succProb: List[float],
        start_node: int,
        end_node: int
    ) -> float:

        from collections import defaultdict
        import heapq

        # 构建无向带权图（邻接表）
        graph = defaultdict(list)

        for i in range(len(edges)):
            nodeA, nodeB = edges[i]
            graph[nodeA].append((nodeB, succProb[i]))
            graph[nodeB].append((nodeA, succProb[i]))

        # 最大堆：(负概率, 节点), 使用负数模拟最大堆
        maxHeap = [(-1, start_node)]
        visited = set()

        while maxHeap:
            # 弹出当前成功概率最大的节点
            curProb, curNode = heapq.heappop(maxHeap)

            # 到达终点, 返回最大成功概率
            if curNode == end_node:
                return curProb * -1

            # 跳过已经确定最大成功概率的节点
            if curNode in visited:
                continue

            # 标记当前节点已访问
            visited.add(curNode)

            # 遍历当前节点的所有邻居
            for neighNode, neighProb in graph[curNode]:
                if neighNode not in visited:
                    # 路径概率相乘, 加入最大堆
                    heapq.heappush(
                        maxHeap,
                        (neighProb * curProb, neighNode)
                    )

        # 无法到达终点
        return 0
