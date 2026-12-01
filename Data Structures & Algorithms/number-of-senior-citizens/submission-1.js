class Solution {
    /**
     * @param {string[]} details
     * @return {number}
     */
    countSeniors(details) {
        return details.reduce((acc, s) => {
            const age = s.match(/[a-zA-Z]+(\d{2})/)?.[1];
            if (+age > 60) {
                acc++
            }
            return acc
        }, 0)
    }
}
