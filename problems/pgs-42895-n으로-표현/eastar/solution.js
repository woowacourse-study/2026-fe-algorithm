function solution(N, number) {
    var answer = -1;
    const dp = [0,0,0,0,0,0,0,0,0,0];
    dp[1] = new Set([N]);
    dp[2] = new Set([11*N, 2*N, 0, 1, N*N]);
    for (let i=3; i <= 8; i++) {
        const value = [0];
        // NNN
        for (let j=0; j<i; j++) {
            value[0] += 10**j * N;
        }

        //
        for (let j=1; j<i; j++) {
            for (const e of dp[j]) {
                for (const ee of dp[i-j]) {
                    value.push(e+ee);
                    value.push(e-ee);
                    value.push(e*ee);
                    value.push(Math.floor(e/ee));
                }
            }
        }
        dp[i] = new Set(value);
    }

    for (let i=1; i<=8; i++) {
        if (dp[i].has(number)) {
            answer = i;
            break;
        }
    }
    return answer;
}
