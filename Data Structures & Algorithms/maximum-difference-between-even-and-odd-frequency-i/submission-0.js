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
        const isEven = (n) => n % 2 === 0;

        const res =  Object.values(group).reduce(({ maxOdd, minEven }, num) => {
            if (isEven(num)) minEven = Math.min(minEven, num);
            else maxOdd = Math.max(maxOdd, num)
            return { maxOdd, minEven }
        }, {
            maxOdd: -Infinity, 
            minEven: Infinity
        })

        return res.maxOdd - res.minEven
    }
}
