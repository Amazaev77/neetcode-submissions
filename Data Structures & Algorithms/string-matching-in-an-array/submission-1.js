class Solution {
    /**
     * @param {string[]} words
     * @return {string[]}
     */
    stringMatching(words) {
        const subs = [];
        for (let i = 0; i < words.length; i++) {
            const idx = words.findIndex(
              (s, ind) => ind !== i && s.includes(words[i])
            );
            if (idx !== -1) {
                subs.push(words[i]);
            }
        }
        return subs;
    }
}
