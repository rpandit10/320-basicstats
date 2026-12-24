class BasicStats {
    /**
     * Returns the largest number in an array
     * @param {number[]} nums non empty array of numbers
     * @returns {number} the maximum value
     */
    max(nums) {
      return Math.max(...nums);
    }
  
    /**
     * Returns the smallest number in an array
     * @param {number[]} nums non empty array of numbers
     * @returns {number} the minimum value
     */
    min(nums) {
      return Math.min(...nums);
    }
  }
  
  module.exports = BasicStats;