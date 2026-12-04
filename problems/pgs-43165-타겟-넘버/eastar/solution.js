function solution(numbers, target) {
    var answer = 0;
    const length = numbers.length;
    var index = -1;
    var now = 0;

    function dfs(index, now) {
        if (index === length-1) {
            if (now === target) {
                answer += 1;
            }
            return;
        }

        dfs(index+1, now+numbers[index+1]);
        dfs(index+1, now-numbers[index+1]);
    }

    dfs(index, now);

    return answer;
}
