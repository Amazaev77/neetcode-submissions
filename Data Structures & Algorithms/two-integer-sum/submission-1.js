 class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
          for (let i = 0; i < nums.length; i++) {
            let num = nums[i]
            for (let l = 0; l < nums.length; l++) {
                const curNum = nums[l]
                if (l === i) continue;
                if (curNum + num === target) {
                   return i < l ? [i, l]: [l, i] 
                }
                  
            }
        }
    }
}
