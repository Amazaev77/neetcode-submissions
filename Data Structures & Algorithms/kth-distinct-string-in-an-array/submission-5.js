class Solution {
    /**
     * @param {string[]} arr
     * @param {number} k
     * @return {string}
     */
    kthDistinct(arr, k) {
        const map = new Map()

        for (let l of arr) {
            map.set(l, (map.get(l) || 0) + 1)
        }

        for (const [s, count] of map) {
            if (count === 1 && --k === 0) {
                return s
            }
        }

        return ''

        
    }
}
