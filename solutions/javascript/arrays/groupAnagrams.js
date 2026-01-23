/**
 * Problem: Group Anagrams
 * Source: https://leetcode.com/problems/group-anagrams
 * Difficulty: Medium
 * Category: Arrays, HashMap
 *
 * Given an array of strings strs, group the anagrams together. You can return the answer in any order.* Return the maximum amount of water a container can store
 
 * Time Complexity: O(n) - Single pass through the array
 * Space Complexity: O(n) - We need a hasmap to keep the list of the anagrams we can locate
 * 
 * N:B: You will notice we used a sort() method for strs[i] which is usually O(nlogn) if we don't know the number of n elements. In this case,
 * we are informed that the length of strs[i] cannot exceed 100 characters. Since strs[i].length is constant, we can assume that the sort() algorithm in this case is O(1)
 */


/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function (strs) {

    const map = new Map();
    for (const str of strs) {
        const sortedString = str.split('').sort().join('');
        const sortedStringKey = map.get(sortedString) || undefined;
        if (sortedStringKey) sortedStringKey.push(str);
        else map.set(sortedString, [str]);
    }

    return [...map.values()];
};