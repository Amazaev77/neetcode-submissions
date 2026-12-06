class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    maxDifference(s) {
        const group = {}
        
        for (let l of s) {
            group[l] = (group[l] || 0) + 1
        }
        let maxOdd = -Infinity
        let minEven = Infinity

        for (let n of Object.values(group)) {
            if (n % 2 === 0) minEven = Math.min(minEven, n);
            else maxOdd = Math.max(maxOdd, n)
        }

        return maxOdd - minEven
    }
}
