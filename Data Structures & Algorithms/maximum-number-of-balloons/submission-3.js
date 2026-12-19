class Solution {
    /**
     * @param {string} text
     * @return {number}
     */
    maxNumberOfBalloons(text) {
        text = text.toLowerCase()

        let balloon = ""
        const set = new Set(["b", "a", "l", "o", "n"])

        for (let i = 0; i < text.length; i++) {
            if (set.has(text[i])) {
                balloon += text[i]
            }
        }
        const word = "balloon"
        let count = 0
        for (let i = 0; i < word.length; i++) {
            const l = word[i]
            if (balloon.includes(l)) {
                balloon = balloon.replace(l, "")
            } else {
                break;
            }
            if (l === "n") {
                count++
                i = -1
            }
        }
        return count
    }
}
