class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const unique = new Set();
        for (let i = 0; i <= nums.length; i++) {
            let num = nums[i]
            if (unique.has(num)) return true;
            unique.add(num)
        }
        return false;
    }
}
