class ListNode:
    def __init__(self, key=None, value=None, nxt=None):
        self.key = key
        self.value = value
        self.next = nxt


class MyHashMap:
    def __init__(self):
        # 桶数量，质数1009，减少哈希冲突
        self.capacity = 1009
        # 每个桶放置哑哨兵节点，哨兵不存业务数据，简化链表头节点的增删逻辑
        self.arr = [ListNode(-1, -1) for _ in range(self.capacity)]

    def put(self, key: int, value: int) -> None:
        """插入或更新key‑value，key已存在则更新value"""
        idx = key % self.capacity
        pre = self.arr[idx]   # pre为前驱节点，初始指向哨兵
        cur = pre.next        # cur从第一个真实节点开始遍历

        while cur is not None:
            # key已存在，直接更新value后返回
            if cur.key == key:
                cur.value = value
                return
            pre = cur
            cur = cur.next
        # 遍历完链表没有找到该key，尾部追加新节点
        pre.next = ListNode(key, value)

    def get(self, key: int) -> int:
        """获取key对应的value，不存在返回-1"""
        idx = key % self.capacity
        cur = self.arr[idx].next  # 跳过哨兵，直接取真实节点

        while cur is not None:
            if cur.key == key:
                return cur.value
            cur = cur.next
        # 链表遍历完毕未匹配到key
        return -1

    def remove(self, key: int) -> None:
        """移除key对应的键值对，key不存在则什么都不做"""
        idx = key % self.capacity
        cur = self.arr[idx]  # cur停在哨兵，用cur.next访问待判断节点

        while cur.next is not None:
            # 下一个节点就是要删除的目标
            if cur.next.key == key:
                removed_node = cur.next
                # 跳过被删除节点，完成链表摘除
                cur.next = removed_node.next
                # 断开被删除节点的引用，帮助垃圾回收
                removed_node.next = None
                return
            cur = cur.next
