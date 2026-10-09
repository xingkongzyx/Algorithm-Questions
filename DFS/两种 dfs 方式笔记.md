# DFS / Backtracking：递归状态定义的完整笔记

## 一、写递归之前，最重要的不是代码，而是定义状态

很多 DFS / Backtracking 写乱，并不是不会递归，而是没有先回答：

> `dfs(...)` 被调用的这一刻，参数到底代表什么状态？

尤其要明确：

> **当前节点已经处理了吗？**

这是很多 DFS 写法差异的根源。

我们可以把常见递归分成两种状态定义：

```
方式 A：当前节点已经处理好，再进入 dfs

方式 B：先进入 dfs，再由当前层处理当前节点
```

两种通常都可以写对。

真正重要的是：

> 一旦选择了一种定义，整个递归过程必须始终保持一致。

# 二、方式 A：上一层处理好，再进入当前层

## 核心定义

假设：

```
dfs(cur)
```

它的含义是：

> 当 `dfs(cur)` 被调用时，`cur` 已经处理完成。

例如 `visited`：

```
visited.add(next)
dfs(next)
```

调用 `dfs(next)` 的时候：

```
next 已经在 visited 中
```

## 通用结构

```
visited.add(start)

def dfs(cur):
    process(cur)

    for nxt in graph[cur]:
        if nxt in visited:
            continue

        visited.add(nxt)
        dfs(nxt)
```

图示：

```
当前层 cur
   │
   │ 找到 next
   ▼
处理 next
visited.add(next)
   │
   ▼
dfs(next)
   │
   ▼
进入 next 层
```

所以可以简单记：

```
处理 next
    ↓
进入 next
```

# 三、方式 B：先进入当前层，再处理自己

## 核心定义

假设：

```
dfs(cur)
```

它的含义是：

> 当 `dfs(cur)` 被调用时，`cur` 还不一定处理过。

于是当前层自己负责：

```
if cur in visited:
    return

visited.add(cur)
```

## 通用结构

```
def dfs(cur):
    if cur in visited:
        return

    visited.add(cur)

    for nxt in graph[cur]:
        dfs(nxt)
```

图示：

```
当前层 cur
   │
   ▼
dfs(next)
   │
   ▼
进入 next 层
   │
   ▼
检查 next
   │
   ▼
处理 next
visited.add(next)
```

简单记：

```
进入 next
    ↓
处理 next
```

# 四、最清楚的例子：Keys and Rooms

这道题特别适合观察两种递归，因为没有复杂的额外状态。

## 写法 A：上一层处理下一节点

```
class Solution:
    def canVisitAllRooms(self, rooms: list[list[int]]) -> bool:
        visited = set()

        def dfs(cur):
            for nxt in rooms[cur]:
                if nxt in visited:
                    continue

                visited.add(nxt)
                dfs(nxt)

        visited.add(0)
        dfs(0)

        return len(visited) == len(rooms)
```

递归定义：

> 进入 `dfs(cur)` 时，`cur` 已经在 visited 中。

所以第一次必须：

```
visited.add(0)
dfs(0)
```

而递归下一层：

```
visited.add(nxt)
dfs(nxt)
```

也是：

```
先处理 nxt
↓
再进入 dfs(nxt)
```

## 写法 B：当前层处理自己

```
class Solution:
    def canVisitAllRooms(self, rooms: list[list[int]]) -> bool:
        visited = set()

        def dfs(cur):
            if cur in visited:
                return

            visited.add(cur)

            for nxt in rooms[cur]:
                dfs(nxt)

        dfs(0)

        return len(visited) == len(rooms)
```

递归定义：

> 进入 `dfs(cur)` 时，`cur` 还没有保证被处理。

所以直接：

```
dfs(0)
```

进入以后由 `0` 自己处理：

```
visited.add(0)
```

## 两种方式放在一起

```
方式 A

parent
  │
  ├── visited.add(child)
  │
  └── dfs(child)
          ↑
       child 已处理
方式 B

parent
  │
  └── dfs(child)
          │
          ├── 判断 child
          │
          └── visited.add(child)
```

这是理解两种递归状态最好的例子之一。

# 五、一个非常实用的问题

以后写 DFS 时先问：

> 当前节点是由 parent 处理，还是由自己处理？

如果答案是：

```
parent 处理
```

通常结构是：

```
prepare(next)
dfs(next)
```

如果答案是：

```
自己处理
```

通常结构是：

```
dfs(next)
```

然后下一层：

```
def dfs(cur):
    prepare(cur)
```

# 六、Word Search I 中的两种写法

假设：

```
dfs(row, col, index)
```

要匹配：

```
word = "CAT"
```

## 方式 A：当前位置已经匹配完成

定义：

> 进入 `dfs(row, col, index)` 时，当前位置已经成功匹配 `word[index]`。

例如：

```
board[row][col] = A
index = 1
```

意味着：

```
A 已经匹配完成
```

所以当前层要考虑的是下一格：

```
nextIndex = index + 1

if board[nextRow][nextCol] == word[nextIndex]:
    dfs(nextRow, nextCol, nextIndex)
```

状态流：

```
当前 A 已经匹配
        │
        ▼
检查邻居是不是 T
        │
        ▼
如果是
        │
        ▼
进入 dfs(T)
```

## 方式 B：当前位置由当前层匹配

定义：

> 进入 `dfs(row, col, index)` 时，当前位置还没和 `word[index]` 比较。

于是：

```
def dfs(row, col, index):
    if board[row][col] != word[index]:
        return False

    # 当前字符到这里才匹配成功
```

状态流：

```
进入 A
  │
  ▼
A == word[index] ?
  │
  ▼
匹配成功
  │
  ▼
再去下一格
```

# 七、Word Search II + Trie 中的两种写法

Trie：

```
root
 └── c
      └── a
           └── t
                isEnd = True
```

## 方式 A：node 已经对应当前位置

定义：

```
dfs(row, col, node)
```

表示：

> `board[row][col]` 已经匹配完成，并且 `node` 就是这个字符对应的 TrieNode。

例如：

```
board[row][col] = 't'
node = tNode
```

所以一进入：

```
if node.isEnd:
    answer.append(node.word)
```

即可。

下一步：

```
nextChar = board[nextRow][nextCol]

if nextChar in node.children:
    dfs(
        nextRow,
        nextCol,
        node.children[nextChar]
    )
```

图示：

```
棋盘位置：t
Trie位置：tNode

     完全对齐
        │
        ▼
检查 tNode.isEnd
```

## 方式 B：当前字符还没被 Trie 消费

定义：

```
dfs(row, col, node)
```

表示：

> `node` 是读取当前棋盘字符之前的 Trie 状态。

例如：

```
board[row][col] = 't'
node = aNode
```

当前层先：

```
char = board[row][col]

if char not in node.children:
    return

nextNode = node.children[char]
```

于是：

```
aNode
  │
读取 t
  ▼
tNode
```

然后把：

```
nextNode
```

传给下一层。

## 两种写法最大的视觉区别

方式 A：

```
board:  t
        │
Trie:  tNode

位置和状态对齐
```

方式 B：

```
board:  t
        │
Trie:  aNode
        │
        └── 当前层消费 t 后才到 tNode
```

两者都能写对。

但如果采用方式 B，就必须时刻记住：

> 我虽然已经站在棋盘的 `t` 上，但 Trie node 可能还停留在 `a`。

因此更容易出现“差一层”的判断问题。

# 八、Evaluate Division 中的状态

例如：

```
a --2--> b --3--> c
```

DFS：

```
dfs(curNode, target, curVal)
```

可以定义：

> 进入当前 DFS 时，我已经位于 `curNode`，并且 `curVal` 已经是从起点走到当前节点的累计结果。

开始：

```
dfs("a", target, 1)
```

状态：

```
位置 = a
值 = 1
```

走向 `b`：

```
nextVal = 1 * 2
dfs("b", target, 2)
```

进入 `b` 时：

```
位置 = b
值 = 2
```

走向 `c`：

```
nextVal = 2 * 3
dfs("c", target, 6)
```

进入 `c` 时：

```
位置 = c
值 = 6
```

所以：

```
if curNode == target:
    return curVal
```

非常自然。

状态变化：

```
(a, 1)
   │ ×2
   ▼
(b, 2)
   │ ×3
   ▼
(c, 6)
```

这里也是：

> 下一层需要的完整状态，由上一层先计算出来，再传进去。

# 九、DFS 的状态不只有一个

一个 DFS 往往同时携带很多种状态。

例如：

```
dfs(node, curVal, visited)
```

可以拆成：

## 1. 位置状态

表示：

> 我现在在哪里？

例如：

```
node
row, col
current
```

## 2. 累积状态

表示：

> 我一路走到这里，已经积累了什么？

例如：

```
curVal
currentSum
index
TrieNode
remaining
```

## 3. 路径约束状态

表示：

> 当前路径已经占用了什么？

例如：

```
visited
used
path
chosen
```

可以这样理解：

```
dfs(
    当前在哪里,
    目前积累到哪里,
    当前路径用了什么
)
```

# 十、visited 是一种状态，但它比较特殊

`visited` 属于：

> 路径约束状态 / 搜索历史状态。

它通常不是用来描述“当前节点是什么”，而是描述：

> 哪些节点以后不能再走。

例如：

```
A → B → C
    ↑   │
    └───┘
```

没有 visited：

```
A → B → C → B → C → B → ...
```

可能无限循环。

# 十一、visited 在哪里添加？

这个问题和前面的两种递归方式完全对应。

## 方式 A：上一层处理

定义：

> 进入 `dfs(cur)` 时，cur 已经 visited。

于是：

```
visited.add(next)
dfs(next)
```

启动：

```
visited.add(start)
dfs(start)
```

## 方式 B：当前层处理

定义：

> 进入 dfs 时，当前节点还不一定 visited。

于是：

```
def dfs(cur):
    if cur in visited:
        return

    visited.add(cur)
```

启动：

```
dfs(start)
```

这两个都是正确设计。

# 十二、visited 要不要 remove？

这是另外一个问题。

一定要把它和：

> “visited 在哪一层 add？”

区分开。

这是两个完全不同的维度。

## 情况一：visited 表示当前路径

例如：

```
visited = 当前这条递归路径上已经使用的节点
```

那么回到上一层之后，这个节点可能需要重新使用。

所以：

```
visited.add(next)

dfs(next)

visited.remove(next)
```

也就是经典 Backtracking：

```
做选择
   ↓
递归
   ↓
撤销选择
```

## 情况二：visited 表示整个搜索历史

例如：

```
visited = 这一次 DFS 已经完整探索过的节点
```

那么不需要删除。

例如：

```
visited.add(next)
dfs(next)
```

然后一直保留。

常见题：

```
Keys and Rooms
Valid Path
Number of Provinces
Connected Components
```

因为一个节点一旦完整搜索过：

> 再从别的路径来到它，也没有必要重新搜索。

# 十三、DFS 和 Backtracking 不是同一个维度

这一点非常重要。

很多人会把：

```
DFS
Backtracking
两种递归方式
```

混在一起。

实际上它们是不同的问题。

## DFS 解决：

> 我要沿着状态空间往深处搜索。

## Backtracking 解决：

> 当前分支结束后，我修改过的状态需不需要恢复？

经典：

```
make_choice()

dfs(...)

undo_choice()
```

## 两种递归状态定义解决：

> 当前节点是在进入 DFS 前处理，还是进入 DFS 后处理？

所以可以画成两个独立维度：

```
                当前节点怎么处理
              ┌───────────────┐
              │ parent │ 自己 │
┌─────────────┼────────┼──────┤
│ 状态不恢复   │   ✓    │  ✓   │
│ 状态要恢复   │   ✓    │  ✓   │
└─────────────┴────────┴──────┘
```

理论上四种组合都可能存在。

# 十四、什么时候是 Backtracking？

看到这种结构：

```
修改状态

dfs(...)

恢复状态
```

通常就是 Backtracking。

例如：

```
path.append(x)

dfs(...)

path.pop()
```

或者：

```
visited.add(x)

dfs(...)

visited.remove(x)
```

或者：

```
board[r][c] = "#"

dfs(...)

board[r][c] = oldValue
```

本质都是：

```
做选择
   ↓
探索这个选择造成的未来
   ↓
回来
   ↓
恢复成选择之前
```

# 十五、为什么 Backtracking 经常更自然地使用“上一层处理”？

例如排列组合：

```
for x in choices:
    path.append(x)

    dfs(...)

    path.pop()
```

进入下一层的时候：

```
path 已经包含 x
```

所以天然就是：

> 先构造下一状态，再进入下一层。

图示：

```
path = [1, 2]

选择 3
   │
   ▼
path = [1, 2, 3]
   │
   ▼
dfs(...)
   │
   ▼
回来
   │
   ▼
path.pop()
   │
   ▼
path = [1, 2]
```

这就是非常经典的：

```
forward
→ recurse
→ backward
```

# 十六、是不是所有 DFS / Backtracking 都能用两种方式？

从状态建模角度：

> 很多问题确实可以在两种方式之间改写。

因为本质只是把：

```
“处理当前状态”
```

放在：

```
调用 dfs 之前
```

或者：

```
进入 dfs 之后
```

但是：

> 不代表两种方式在所有题里都同样自然。

## 图 / 网格搜索

通常两种都很好写。

例如：

```
Keys and Rooms
Valid Path
Word Search
Trie Search
```

## 普通树 DFS

通常“当前层处理自己”更自然：

```
def dfs(node):
    if not node:
        return

    process(node)

    dfs(node.left)
    dfs(node.right)
```

## Combination / Permutation

通常：

```
path.append(x)
dfs(...)
path.pop()
```

更自然。

也就是：

> 先构造下一状态，再进入下一层。

所以不要为了统一模板而强迫自己使用某一种。

# 十七、一个非常 general 的 DFS 模板

可以把很多 DFS 抽象成：

```
def dfs(current_state):
    if current_state 不合法:
        return

    if current_state 是答案:
        record()

    for choice in choices:
        next_state = transition(current_state, choice)

        dfs(next_state)
```

这里最核心的是：

```
current_state
```

它到底表示什么。

比如：

```
图搜索
current_state = 当前节点

Word Search
current_state = 当前位置 + 匹配进度

Trie
current_state = 棋盘位置 + TrieNode

Evaluate Division
current_state = 当前节点 + 当前累计乘积

Combination
current_state = 当前 index + 当前 path
```

所以：

> DFS 本质上是在 State Space 上移动。

# 十八、做题时推荐使用的思考流程

以后遇到 DFS / Backtracking，可以按下面顺序想。

## Step 1：我的状态是什么？

问：

```
我现在在哪里？
我已经积累了什么？
我已经用过什么？
```

例如：

```
当前位置：node
累计状态：curVal
路径约束：visited
```

## Step 2：定义一句话

一定尝试说：

> `dfs(...)` 被调用时，意味着 ______。

例如：

```
dfs(cur)

意味着：
我已经到达 cur，而且 cur 已经 visited。
```

或者：

```
dfs(cur)

意味着：
我要尝试访问 cur，但 cur 还没有被处理。
```

如果这句话说不清楚：

> 不要急着写递归。

## Step 3：谁负责处理当前节点？

选择：

```
A. parent 处理
```

还是：

```
B. 当前层自己处理
```

## Step 4：下一状态怎么产生？

例如：

```
nextNode
nextIndex
nextSum
nextTrieNode
nextRemaining
```

问：

> 下一层调用之前，这些状态应该已经算好吗？

## Step 5：状态需不需要恢复？

问：

> 当前分支结束以后，这个状态应该继续保留，还是恢复？

如果需要恢复：

```
Backtracking
```

典型：

```
make_choice()
dfs()
undo_choice()
```

如果不需要：

```
普通 DFS traversal
```

# 十九、最常见的 DFS Bug，其实都是状态定义问题

## Bug 1：差一层

例如：

```
人在 t
Trie node 却还在 a
```

结果却把 `node` 当成 `tNode` 来判断。

## Bug 2：visited 重复处理

例如定义：

```
进入 dfs 时已经 visited
```

却又在当前层把自己加一次。

## Bug 3：忘记初始化 root / start

如果定义：

```
进入 dfs 时当前节点已经处理
```

那么第一次调用前也必须先处理：

```
visited.add(start)
dfs(start)
```

## Bug 4：错误恢复 visited

本来：

```
visited = 全局已经探索过
```

却：

```
visited.remove(x)
```

导致大量重复搜索。

## Bug 5：应该恢复却没恢复

例如 Word Search 当前格子：

```
visited.add(cell)
dfs(...)
```

却忘记：

```
visited.remove(cell)
```

导致别的路径无法再次使用该格子。

# 二十、最终心智模型

不要把 DFS 想成：

```
“我要写一个递归函数。”
```

更好的理解是：

> **我正在状态空间中移动。**

每次 DFS 调用就是：

```
一个完整状态
```

例如：

```
        当前状态 S
           │
     ┌─────┼─────┐
     ▼     ▼     ▼
    S1    S2    S3
     │
     ▼
    ...
```

你真正需要决定的是：

```
什么时候从 S 变成 S1？
```

两种递归方式的区别只在这里：

### 方式 A

```
当前层先完成：

S → S1

然后：

dfs(S1)
```

### 方式 B

```
先进入：

dfs(S1)

然后由 S1 那一层完成自己的处理
```

# 二十一、最终速记版

遇到 DFS / Backtracking，只问下面五句话：

### 1.

> `dfs(...)` 被调用时，代表什么状态？

### 2.

> 当前节点已经处理了吗？

如果已经：

```
parent 处理 next
→ dfs(next)
```

如果没有：

```
dfs(next)
→ next 自己处理
```

### 3.

> visited 表示“当前路径”，还是“整个搜索历史”？

当前路径：

```
add
→ dfs
→ remove
```

整个搜索历史：

```
add
→ dfs
→ 不删除
```

### 4.

> 当前分支结束以后，状态需要恢复吗？

需要：

```
Backtracking
```

不需要：

```
普通 DFS
```

### 5.

> 我的位置状态、累计状态、路径状态分别是什么？

例如：

```
位置：current
累计：curVal
约束：visited
```

# 一句话总结

DFS / Backtracking 最核心的不是背模板，而是：

> **先定义“进入这一层递归时，状态已经完成到哪里”。**

然后再决定：

```
当前层处理自己
```

还是：

```
上一层提前处理下一层
```

只要状态定义始终一致，两种递归方式都可以成立。

而 Backtracking 只是进一步问：

> **这个状态在递归返回以后，要不要恢复？**