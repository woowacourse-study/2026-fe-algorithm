function solution(clothes) {
    var answer = 1;
    const map = new Map();
    for (const cloth of clothes) {
        map.set(cloth[1], (map.get(cloth[1]) ?? 0) + 1)
    }

    const nums = [...map.values()]
    for (const num of nums){
        answer *= (num + 1);
    }


    return answer - 1;
}
