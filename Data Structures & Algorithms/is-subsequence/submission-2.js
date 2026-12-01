class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s, t) {
        let str = ''
        let lastIdx = 0
        for (let i = 0; i < s.length; i++) {
            const ss = s[i]

            for (let l = lastIdx; l < t.length; l++) {
                if (ss !== t[l]) continue;
                if (ss === t[l]) {
                    str += t[l]
                    lastIdx = l + 1
                    break;
                }
            }

        }

        return str === s
    }
}
