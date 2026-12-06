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

        const res =  Object.values(group).reduce(({ maxOdd, minEven }, num) => {
            if (num % 2 === 0) minEven = Math.min(minEven, num);
            else maxOdd = Math.max(maxOdd, num)
            return { maxOdd, minEven }
        }, {
            maxOdd: -Infinity, 
            minEven: Infinity
        })

        return res.maxOdd - res.minEven
    }
}
