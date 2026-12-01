class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        for (let i = 0; i < nums.length; i++) {
            const num = nums[i]

            for (let l = 0; l < nums.length; l++) {
                const curNum = nums[l]
                if (l === i) continue;

                if (num + curNum === target) {
                    return num < curNum ? [i, l] : [l, i]
                }
            }
        }
    }
}
