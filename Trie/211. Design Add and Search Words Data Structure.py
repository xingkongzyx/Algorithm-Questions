""" 
/ 时间复杂度: addWord() 的时间复杂度为 O(n), n 为输入单词的平均长度, search() 的平均时间复杂度为 O(n), 最坏情况下查找的单词全是点, 所以最坏的时间复杂度为 O(n^C), C 固定为 26。
/ 空间复杂度: O(C*N), C 固定为 26, N 为输入单词的长度之和, 最坏情况为所有单词都没有共同的前缀, 每个单词中的每个字母都要占用 O(C) 的空间。
? https://leetcode.cn/problems/design-add-and-search-words-data-structure/solutions/1054648/python-qian-zhui-zi-dian-shu-dfsjian-zhi-g6r0/

! 关于这道问题的难点是通配符 "." 的处理, 其实也不难：在遇到 "." 的时候, 使用递归方法, 将该结点的每一个分支都看过去, 只要有一个分支返回 true 就可以了, 全部分支都走过去, 都没有返回 true 的才返回 false。

"""


class TrieNode:
    def __init__(self):
        self.children = dict()
        self.isEnd = False

class WordDictionary:

    def __init__(self):
        self.root = TrieNode()


    def addWord(self, word: str) -> None:
        cur = self.root

        # 对于一个单词中的所有字母, 如果不存在则插入对应字典, 并且将指针移动到其孩子对应字符位置的TrieNode上
        for char in word:
            if char not in cur.children:
                cur.children[char] = TrieNode()
            cur = cur.children[char]
        
        # 当单词插入完成后, 才把对应位置的isEnd设置为True
        cur.isEnd = True


    def search(self, word: str) -> bool:
        # backtracking(node, idx) 返回：从当前 node 开始，word[idx:] 是否能够匹配一个完整单词。
        def backtracking(node, idx):
            if idx == len(word):
                return node.isEnd

            char = word[idx]

            if char == ".":
                for child in node.children.values():
                    if backtracking(child, idx + 1):
                        return True
                return False

            if char not in node.children:
                return False

            return backtracking(node.children[char], idx + 1)

        return backtracking(self.root, 0)