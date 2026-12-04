function solution(sizes) {
    var w = 0;
    var h = 0;
    for (const size of sizes) {
        // 가로 세로 길이를 큰 순서대로 정렬해서 w에 가로중 제일 큰놈, h에 세로 중 제일 큰놈 넣자.
        const max = Math.max(...size);
        const min = Math.min(...size);
        w = Math.max(w,max);
        h = Math.max(h,min);
    }
    return w*h;
}
