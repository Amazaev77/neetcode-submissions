class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLastWord(s) {
        let assembled = false
        return [...s.trim()].reduceRight((acc, l) => {

            return l === ' ' ? (assembled = true, acc) : assembled ? acc : acc + l
        }, '').length
    }
}
