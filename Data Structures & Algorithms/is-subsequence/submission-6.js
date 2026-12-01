class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s, t) {
        let str = ''
        let lastIdx = 0


        for (let letter of s) {
            for (let l = lastIdx; l < t.length; l++) {
                if (letter !== t[l]) continue;
                if (letter === t[l]) {
                    str += t[l]
                    lastIdx = ++l
                    break;
                }
            }

        }

        return str === s
    }
}
