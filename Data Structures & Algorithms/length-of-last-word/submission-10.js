class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLastWord(s) {
        s = s.trim()
        let lastReversed = ''
        for (let i = s.length - 1; i >= 0; i--) {
            if (s[i] === ' ') break;
            lastReversed += s[i]
        }
        return lastReversed.length
    }
}
