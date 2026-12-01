class Solution {
    /**
     * @param {string[]} details
     * @return {number}
     */
    countSeniors(details) {
        return details.reduce((acc, s) => (
            s.match(/[a-zA-Z]+(\d{2})/)?.[1] > 60 ? ++acc : acc
        ), 0)
    }
}
