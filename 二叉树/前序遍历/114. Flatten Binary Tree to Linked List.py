class Solution:
    def flatten(self, root: TreeNode | None) -> None:

        # dummy 是虚拟头节点，可以想象成火车的起点
        # cur 是火车的尾巴，永远指向当前链表的最后一个节点
        dummy = TreeNode()
        cur = dummy

        def dfs(node):
            nonlocal cur

            if not node:
                return

            # ⭐ 1. 先保存原本的左右子树（非常重要！）
            # 因为接下来我们会修改节点的 left 和 right 指针
            # 如果不提前保存，就可能找不到原本的子树
            #
            # 例如原本：
            #       2
            #      / \
            #     3   4
            #
            # 当 DFS 访问 3 时，会执行 cur.right = 3
            # 此时 cur 是 2，因此 2.right 会从 4 变成 3
            #
            # 如果没有提前保存 right = 4
            # 那么之后 dfs(node.right) 就会再次访问 3，而不是 4！
            #
            # 所以：先记住原本的路，再拆掉原本的路！
            left = node.left
            right = node.right

            # ⭐ 2. 把当前节点接到链表的尾巴
            #
            # 假设目前链表：
            # dummy → 1 → 2
            #             ↑
            #            cur
            #
            # 现在 DFS 找到节点 3
            # 就让 2.right 指向 3：
            #
            # dummy → 1 → 2 → 3
            cur.right = node

            # ⭐ 3. 更新尾指针
            #
            # 因为刚刚已经把 node 接到链表末尾
            # 所以 cur 也必须往后移动
            #
            # dummy → 1 → 2 → 3
            #                 ↑
            #                cur
            #
            # 这样下次找到节点 4，才能接成 3 → 4
            cur = node

            # ⭐ 4. 清除左指针
            #
            # 题目要求展开后是一条只有 right 的链表
            # 所以所有节点的 left 都必须是 None
            cur.left = None

            # ⭐ 5. 按照前序遍历继续寻找节点
            #
            # 顺序：Root → Left → Right
            #
            # 注意：这里使用提前保存的 left 和 right
            # 而不是 node.left 和 node.right
            # 因为原本的指针可能已经被修改了
            #
            # DFS 负责寻找下一个节点
            # cur 负责把找到的节点接到链表尾部
            dfs(left)
            dfs(right)

        # 从根节点开始，把整棵树依次接成链表
        dfs(root)

        # 不需要 return
        # 因为 root 还是指向原本的第一个节点
        # 而整棵树已经通过 right 指针被原地修改