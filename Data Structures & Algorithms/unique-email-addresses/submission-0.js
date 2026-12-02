class Solution {
    /**
     * @param {string[]} emails
     * @return {number}
     */
    numUniqueEmails(emails) {
        const set = new Set()
        emails.forEach((e) => {
            const local = e.slice(0, e.indexOf("@")).replaceAll(".", "").split("+")[0]
            const domen = e.slice(e.indexOf("@"))
            set.add(local + domen)

        })
        return set.size
    }
}
