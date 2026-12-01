class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLastWord(s) {
        let assembled = false
        return [...s.trim()].reduceRight((acc, l) => {
            if (l === ' ') assembled = true;
            
            return assembled ? acc : acc + l
        }, '').length
    }
}
