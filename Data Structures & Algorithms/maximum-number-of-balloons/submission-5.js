class Solution {
    /**
     * @param {string} text
     * @return {number}
     */
    maxNumberOfBalloons(text) {
        text = text.toLowerCase()

        const freq = {}
        const set = new Set(["b", "a", "l", "o", "n"])

        for (let i = 0; i < text.length; i++) {
            if (set.has(text[i])) {
                freq[text[i]] = (freq[text[i]] || 0) + 1
            }
        }
        freq["l"] = Math.floor((freq["l"] || 0) / 2)
        freq["o"] = Math.floor((freq["o"] || 0) / 2)
        
        const values = Object.values(freq)

        return values.length < 5 ? 0 : Math.min(...values)
    }
}
