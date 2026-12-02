class Solution {
    /**
     * @param {string[]} emails
     * @return {number}
     */
    numUniqueEmails(emails) {
        const set = new Set()
        emails.forEach((e) => {
            const [local, domain] = e.split("@")
            const cleanLocal = local.replaceAll(".", "").split("+")[0]
            set.add(cleanLocal + "@" + domain)

        })
        return set.size
    }
}
