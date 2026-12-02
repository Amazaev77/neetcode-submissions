class Solution {
    /**
     * @param {string[]} emails
     * @return {number}
     */
    numUniqueEmails(emails) {
        return emails.reduce((set, e) => {
            const [local, domain] = e.split("@")
            const cleanLocal = local.replaceAll(".", "").split("+")[0]
            set.add(cleanLocal + "@" + domain)

            return set
        }, new Set()).size
    }
}
