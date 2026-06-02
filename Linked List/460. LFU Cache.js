/**
 * ============================================================================
 * LeetCode 460. LFU Cache
 * ============================================================================
 *
 * 题目：实现一个 LFU（Least Frequently Used）缓存，get / put 均要 O(1)。
 *      容量满时，淘汰使用频次最少的 key；若多个 key 频次并列最少，
 *      则淘汰其中最久未使用的（即并列时退化为 LRU）。
 *
 * ---------------------------------------------------------------------------
 * 核心思路：「按频次分桶 + 桶内 LRU」
 * ---------------------------------------------------------------------------
 * 淘汰规则要回答两个问题：
 *   1. 谁的频次最少？           → 维护 minFreq 变量，O(1) 拿到
 *   2. 并列时淘汰谁？（最久未用） → 每个频次挂一条 LRU 双向链表
 *
 * 由此设计三个数据结构：
 *   - keyToNodeMap:    key  -> Node          O(1) 定位节点
 *   - freqToDBListMap: freq -> DBList        每个频次一条 LRU 链表
 *   - minFreq:         当前最小的非空频次     O(1) 找淘汰桶
 *
 * Node 上额外存 freq 字段，这样从 keyToNodeMap 拿到节点后能反查它所在的桶。
 * 每条 DBList：尾部 = 刚使用，头部 = 最久未用；淘汰从头部 removeFirst()。
 *
 * ---------------------------------------------------------------------------
 * 核心动作：increaseFreq(node) —— 把节点从 freq 桶搬到 freq+1 桶
 * ---------------------------------------------------------------------------
 * get 命中 和 put 命中 都触发它。四步：
 *   1. 从 freqToDBListMap[oldFreq] 中 removeNode
 *   2. 若旧桶变空：删除该桶；若 oldFreq === minFreq，则 minFreq = oldFreq + 1
 *      （因为节点马上要落到 oldFreq + 1，新桶一定非空）
 *   3. node.freq++
 *   4. 加到 freqToDBListMap[newFreq] 尾部（不存在就新建）
 *
 * ---------------------------------------------------------------------------
 * 三个操作流程
 * ---------------------------------------------------------------------------
 * get(key):
 *   未命中 → -1
 *   命中   → increaseFreq(node) → 返回 value
 *
 * put(key, value):
 *   capacity === 0       → 直接 return（边界）
 *   key 已存在           → 更新 value + increaseFreq（复用节点保留 freq）
 *   key 不存在 且 已满   → 淘汰 freqToDBListMap[minFreq].removeFirst()
 *   插入新节点（freq=1）→ 加到 freqToDBListMap[1]，无条件 minFreq = 1
 *
 * ---------------------------------------------------------------------------
 * 易错点
 * ---------------------------------------------------------------------------
 *   - put 命中时不要 new Node，否则丢 freq；要复用旧节点只改 value
 *   - 新节点插入后 minFreq 必须无条件设为 1（不是用 Math.min）
 *   - minFreq 只在两处变：插入新 key 后置 1；increaseFreq 中旧桶空且
 *     oldFreq === minFreq 时推进到 oldFreq + 1。其余位置都不该动它
 *   - capacity === 0 的边界用例
 *
 * ---------------------------------------------------------------------------
 * 复杂度：get / put 均为 O(1)
 * ============================================================================
 */

/**
 * 双向链表节点。LFU 中每个 Node 同时记录 freq，
 * 这样从 keyToNodeMap 拿到节点后能 O(1) 定位到它所在的频次桶。
 */
class Node {
    constructor(key, value, prev, next, freq = 1) {
        this.key = key;
        this.value = value;
        this.prev = prev;
        this.next = next;
        this.freq = freq;
    }
}

/**
 * 带哨兵头尾的双向链表。LFU 中每个频次对应一条 DBList，
 * 链表内部按"最近使用"排序：尾部 = 最近用过，头部 = 最久没用。
 * 淘汰时从同频次桶的头部 removeFirst()，实现"同频 LRU"。
 */
class DBList {
    constructor() {
        // head/tail 是哨兵节点，避免 removeNode / addToLast 时判空
        this.head = new Node(-1, -1);
        this.tail = new Node(-1, -1);
        this.head.next = this.tail;
        this.tail.prev = this.head;
        this.size = 0;
    }

    removeNode(node) {
        const prevNode = node.prev;
        const nextNode = node.next;
        prevNode.next = nextNode;
        nextNode.prev = prevNode;
        node.next = null;
        node.prev = null;
        this.size--;
    }

    /** 追加到尾部，表示"刚刚使用过"。 */
    addToLast(node) {
        const prevNode = this.tail.prev;
        prevNode.next = node;
        this.tail.prev = node;
        node.next = this.tail;
        node.prev = prevNode;
        this.size++;
    }

    /** 摘掉头部节点（同频次中最久未使用的），用于淘汰。 */
    removeFirst() {
        if (this.head.next === this.tail) return null;
        const firstNode = this.head.next;
        this.removeNode(firstNode);
        return firstNode;
    }
}

/**
 * LFU 缓存。核心思路：
 *   - keyToNodeMap:    key  -> Node       （O(1) 定位节点）
 *   - freqToDBListMap: freq -> DBList     （每个频次一条 LRU 链表）
 *   - minFreq:         当前最小的非空频次（淘汰时直接命中桶）
 *
 * 淘汰策略 = 频次最少；并列时淘汰最久未用 = freqToDBListMap[minFreq].removeFirst()
 *
 * @param {number} capacity
 */
var LFUCache = function (capacity) {
    this.minFreq = 0;
    this.keyToNodeMap = new Map();
    this.freqToDBListMap = new Map();
    this.capacity = capacity;
};

/**
 * @param {number} key
 * @return {number}
 */
LFUCache.prototype.get = function (key) {
    if (!this.keyToNodeMap.has(key)) return -1;
    const targetNode = this.keyToNodeMap.get(key);
    this.increaseFreq(targetNode);
    return targetNode.value;
};

/**
 * 把节点从 freq 桶搬到 freq+1 桶，并放在新桶尾部（表示刚使用）。
 * get 命中 和 put 命中 都通过这个函数提升频次。
 */
LFUCache.prototype.increaseFreq = function (targetNode) {
    const oldFreq = targetNode.freq;
    const oldList = this.freqToDBListMap.get(oldFreq);
    oldList.removeNode(targetNode);

    // 旧桶清空就回收，避免 minFreq 指向一条空链表
    if (oldList.size === 0) {
        this.freqToDBListMap.delete(oldFreq);
        if (this.minFreq === oldFreq) {
            // 节点马上要落到 oldFreq+1，所以 minFreq 直接推进到它
            this.minFreq = oldFreq + 1;
        }
    }

    const newFreq = oldFreq + 1;
    targetNode.freq = newFreq;
    if (!this.freqToDBListMap.has(newFreq)) {
        this.freqToDBListMap.set(newFreq, new DBList());
    }
    this.freqToDBListMap.get(newFreq).addToLast(targetNode);
};

/**
 * @param {number} key
 * @param {number} value
 * @return {void}
 */
LFUCache.prototype.put = function (key, value) {
    if (this.capacity === 0) return;

    // 命中：更新 value 并提升频次（节点对象复用，保留 freq 信息）
    if (this.keyToNodeMap.has(key)) {
        const targetNode = this.keyToNodeMap.get(key);
        targetNode.value = value;
        this.increaseFreq(targetNode);
        return;
    }

    // 满了就先淘汰 minFreq 桶头部（同频中最久未用）
    if (this.keyToNodeMap.size === this.capacity) {
        const minFreqList = this.freqToDBListMap.get(this.minFreq);
        const removedNode = minFreqList.removeFirst();
        this.keyToNodeMap.delete(removedNode.key);
        if (minFreqList.size === 0) {
            this.freqToDBListMap.delete(this.minFreq);
        }
        // 不需要更新 minFreq，下面会无条件重置为 1
    }

    // 新节点初始 freq = 1，无条件把 minFreq 拉回 1
    const newNode = new Node(key, value);
    if (!this.freqToDBListMap.has(1)) {
        this.freqToDBListMap.set(1, new DBList());
    }
    this.freqToDBListMap.get(1).addToLast(newNode);
    this.keyToNodeMap.set(key, newNode);
    this.minFreq = 1;
};
