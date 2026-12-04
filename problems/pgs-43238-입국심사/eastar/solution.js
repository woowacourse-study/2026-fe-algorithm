function solution(n, times) {
    var left = 0;
    var right = Math.min(...times) * n;

    while(left < right) {
        const mid = left + Math.floor((right - left) / 2);
        const sum = times.reduce((a,b) => a + Math.floor(mid / b), 0);
        if (sum >= n) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
