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

        const uniq = Object.entries(group).filter(([k, v]) => v === 1)
        if (uniq.length < k) return ''

        for (let i = 0; i < uniq.length; i++) {
            const [key] = uniq[i]
            if (i + 1 === k) {
                return key
            }
        }

        
    }
}
