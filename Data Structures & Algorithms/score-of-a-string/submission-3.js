class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    scoreOfString(s) {
        return [...s].reduce((acc, letter, i) => {
            if (i === 0) return acc;
            return acc += Math.abs(letter.charCodeAt() - s[i - 1].charCodeAt())
        }, 0)
    }
}
