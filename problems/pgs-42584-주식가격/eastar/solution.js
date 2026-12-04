function solution(prices) {
    const length = prices.length;
    var answer = Array(length).fill(0);

    for (let i=0; i < length-1; i++) {
        for (let j=i+1; j < length; j++) {
            if (prices[i] > prices[j] || j === length-1) {
                answer[i] += (j-i);
                break;
            }

        }
    }
    return answer;
}
