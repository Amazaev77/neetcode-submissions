class Solution {
    /**
     * @param {string[]} arr
     * @param {number} k
     * @return {string}
     */
    kthDistinct(arr, k) {
        const group = {}

        for (let l of arr) {
            group[l] = (group[l] || 0) + 1
        }

        const uniq = Object.entries(group).filter((a) => a[1] === 1)
        if (uniq.length < k) return ''

        return uniq[k - 1][0]

        
    }
}
