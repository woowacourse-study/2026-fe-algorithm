function solution(nums) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        map.has(nums[i]) ? map.set(nums[i], map.get(nums[i]) + 1) : map.set(nums[i], 1);
    }
    if ([...map.keys()].length >= nums.length / 2) {
        return nums.length / 2;
    }
    return [...map.keys()].length;
}
