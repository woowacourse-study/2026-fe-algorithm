function solution(n, lost, reserve) {
    const reserveSet = new Set(reserve);
    const sortedLost = lost.toSorted((a,b) => a-b).filter((e) => {
        if (reserveSet.has(e)) {
            reserveSet.delete(e);
            return false;
        }
        return true;
    });
    var answer = n-sortedLost.length;
    for (const e of sortedLost) {
        if (reserveSet.has(e-1)) {
            answer += 1;
            reserveSet.delete(e-1);
            continue;
        }
        if (reserveSet.has(e+1)) {
            answer += 1;
            reserveSet.delete(e+1);
            continue;
        }
    }
    return answer;
}
