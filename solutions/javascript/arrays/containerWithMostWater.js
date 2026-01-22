/**
 * Problem: Container With Most Water
 * Source: https://leetcode.com/problems/container-with-most-water
 * Difficulty: Medium
 * Category: Arrays, Two Pointers
 *
 * You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).
 * Find two lines that together with the x-axis form a container, such that the container contains the most water.
 * Return the maximum amount of water a container can store
 *
 * Time Complexity: O(n) - Single pass through the array
 * Space Complexity: O(1) - No use of extra data structure
 */


/**
 * @param {number[]} height
 * @return {number}
 */
function maxArea(height) {

    let [left, right, maxArea] = [0, height.length - 1, 0];
    while (left < right) {

        const [leftValue, rightValue] = [height[left], height[right]];
        const area = Math.min(leftValue, rightValue) * (right - left);
        maxArea = Math.max(area, maxArea);
        if (rightValue > leftValue) left++;
        else right--;
    }
    return maxArea;
};