function solution(arr) {
    var before = 10;
    var answer = [];
    arr.forEach((now) => {
        if(before !== now) {
            answer.push(now);
            before = now;
        }
    });

    return answer;
}
