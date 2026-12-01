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
            for (let l = lastIdx; l < t.length; l++) {
                if (s[i] !== t[l]) continue;
                if (s[i] === t[l]) {
                    str += t[l]
                    lastIdx = ++l
                    break;
                }
            }

        }

        return str === s
    }
}
