function solution(n, computers) {
    var answer = 0;
    const net = new Array(n).fill(0);
    // console.log(net);
    function dfs(index, num) {
        if (net[index] !== 0) return;

        net[index] = num;
        const computer = computers[index];
        for (let i = 0; i < computer.length; i++) {
            if (computer[i] === 1) {
                dfs(i,num)
            }
        }
    }

    for (let i = 0; i < n; i++) {
        if (net[i] === 0) {
            answer += 1;
            dfs(i,answer);
        }
    }

    return answer;
}
