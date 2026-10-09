class HitCounter:
    def __init__(self):
        self.buckets = [-1] * 300
        self.count = [0] * 300

    def hit(self, timeStamp):
        idx = timeStamp % 300
        if self.buckets[idx] != timeStamp:
            self.count[idx] = 0

        self.count[idx] += 1
        self.buckets[idx] = timeStamp

    def getHits(self, timestamp):
        startTime = timestamp - 300 + 1
        res = 0
        for i in range(300):
            if self.buckets[i] >= startTime:
                res += self.count[i]
        return res


counter = HitCounter()
counter.hit(1)     #  在时刻 1 敲击一次。
counter.hit(2)     #  在时刻 2 敲击一次。
counter.hit(3)     #  在时刻 3 敲击一次。
print(counter.getHits(4)) # 在时刻 4 统计过去 5 分钟内的敲击次数, 函数返回 3 。
counter.hit(300) # 在时刻 300 敲击一次。
print(counter.getHits(300)) #  在时刻 300 统计过去 5 分钟内的敲击次数，函数返回 4 。
print(counter.getHits(301)) #  在时刻 301 统计过去 5 分钟内的敲击次数，函数返回 3 。