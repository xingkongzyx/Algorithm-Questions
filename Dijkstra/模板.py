
# ?【NeetCode - Advanced Algorithms】 https://www.bilibili.com/video/BV1eidTYoEbq/?p=15&share_source=copy_web&vd_source=457123903101adf03cc27001187d0fbb
# ? 文字版: https://leetcode.cn/problems/path-with-maximum-probability/solutions/990188/dijkstra-suan-fa-xiang-jie-by-labuladong-8zhv/
# Given a connected graph represented by a list of edges, where
# edge[0] = src, edge[1] = dst, and edge[2] = weight,
# find the shortest path from src to every other node in the
# graph. There are n nodes in the graph.
# O(E * logV), O(E * logE) is also correct.
import heapq

def shortestPath(edges, n, start_node):
    graph = {}

    for node in range(1, n + 1):
        graph[node] = []

    # Build adjacency list
    for from_node, to_node, weight in edges:
        graph[from_node].append((to_node, weight))

    # node -> shortest distance from start_node
    shortest = {}

    # (distance, node)
    minHeap = [(0, start_node)]

    while minHeap:
        curDist, curNode = heapq.heappop(minHeap)

        if curNode in shortest:
            continue

        # Finalize shortest distance
        shortest[curNode] = curDist

        for neighNode, edgeWeight in graph[curNode]:
            if neighNode not in shortest:
                heapq.heappush(
                    minHeap,
                    (curDist + edgeWeight, neighNode)
                )

    return shortest
