from typing import List
from collections import defaultdict


class Solution:
    def subdomainVisits(self, cpdomains: List[str]) -> List[str]:
        # 用字典记录每个域名的总访问次数。
        # defaultdict(int) 的默认值是 0，
        # 所以可以直接使用 += 来累计访问次数。
        visit_count_by_domain = defaultdict(int)

        # 每个元素的格式类似：
        # "9001 discuss.leetcode.com"
        for count_and_domain in cpdomains:

            # split() 按空白字符拆分字符串。
            # 例如：
            # "9001 discuss.leetcode.com"
            # ->
            # count_str = "9001"
            # full_domain = "discuss.leetcode.com"
            count_str, full_domain = count_and_domain.split()

            # split() 得到的是字符串，
            # 所以访问次数需要转换成整数。
            visit_count = int(count_str)

            # 将完整域名按照 "." 拆分。
            # 例如：
            # "discuss.leetcode.com"
            # ->
            # ["discuss", "leetcode", "com"]
            domain_parts = full_domain.split(".")

            # 从不同位置开始拼接，从而得到所有有效的父域名。
            #
            # domain_parts:
            # ["discuss", "leetcode", "com"]
            #
            # start_index = 0:
            # "discuss.leetcode.com"
            #
            # start_index = 1:
            # "leetcode.com"
            #
            # start_index = 2:
            # "com"
            for start_index in range(len(domain_parts)):

                # domain_parts[start_index:] 取得当前位置到结尾的部分。
                #
                # 例如：
                # ["leetcode", "com"]
                #
                # 再通过 ".".join(...) 拼接成：
                # "leetcode.com"
                current_subdomain = ".".join(domain_parts[start_index:])

                # 当前完整域名的访问次数，
                # 同样也属于它的所有父域名。
                visit_count_by_domain[current_subdomain] += visit_count

        result = []

        # 将字典中的结果转换成题目要求的字符串格式：
        # "访问次数 域名"
        for domain, total_visit_count in visit_count_by_domain.items():

            # 使用 f-string 比下面这种写法更清晰：
            #
            # str(total_visit_count) + " " + domain
            #
            # f-string 会自动把整数转换成字符串。
            result.append(f"{total_visit_count} {domain}")

        return result
