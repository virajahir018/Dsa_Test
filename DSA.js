function TwoSum(nums, k) {

    let map = new Map();

    for (let i = 0; i < nums.length; i++) {

        let t = k - nums[i];

        if (map.has(t)) {
            return [map.get(t), i];
        }

        map.set(nums[i], i);

    }

    return []

}
// console.log(TwoSum([2, 7, 11, 15], 9))

function LongestSubstringWithoutRepeatingCharacters(s, k) {
    let set = new Set();

    let left = 0;
    let max = 0;

    for (let right = 0; right < s.length; right++) {

        while (set.has(s[right])) {
            set.delete(s[left]);
            left++;
        }

        set.add(s[right]);

        max = Math.max(max, right + 1 - left)
    }
    return max

}
console.log(LongestSubstringWithoutRepeatingCharacters("abcabcbb", 3));

function NextGreaterElement(nums) {

    let arr = [];
    let n = nums.length;

    for (let i = 0; i < n; i++) {
        arr.push(-1);
    }

    for (let i = 0; i < n - 1; i++) {

        let cur = i + 1;

        while (nums[i] > nums[cur]) {
            cur++;
        }

        if (nums[i] < nums[cur]) {
            arr[i] = nums[cur];
        }
    }
    return arr
}
// console.log(NextGreaterElement([4, 5, 2, 25]));

function Revers(str) {
    let l = 0;
    let r = str.length - 1;

    let arr = str.split("");

    while (l < r) {
        [arr[l], arr[r]] = [arr[r], arr[l]];
        l++;
        r--;
    }

    return arr.join("");
}
// console.log(Revers("abcd"))