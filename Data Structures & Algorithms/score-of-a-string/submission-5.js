class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    scoreOfString(s) {
        return [...s].reduce((acc, l, i) => {
            if (i === 0) return acc;
            const getCode = (le) => le.charCodeAt() 
            return acc += Math.abs(getCode(l) - getCode(s[i - 1]))
        }, 0)
    }
}
