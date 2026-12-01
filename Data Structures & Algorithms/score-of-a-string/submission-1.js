class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    scoreOfString(s) {
        let sum = 0
        for (let i = 1; i < s.length; i++) {
            const cur = s[i].charCodeAt()
            const prev = s[i - 1].charCodeAt()

            sum += Math.abs(cur - prev)
        }
        return sum
    }
}
