class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let pref = ''
        const set = new Set();
        let idx = 1
        for (let i = 0; i < strs.length; i++) {
            const word = strs[i]
            set.add(word.slice(0, idx))

            const isLast = i === strs.length - 1
            if (new Set(strs).size === 1) {
                return strs[0]
            }
            if (isLast && set.size === 1) {
                pref = word.slice(0, idx)
                i = -1
                idx++
                set.clear()
            }
        }

        return pref
    }
}
