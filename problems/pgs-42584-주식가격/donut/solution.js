function solution(prices) {
    const answer = new Array(prices.length).fill(0)
    
    for(let i = 0; i < prices.length; i++){
        const target = prices[i]
        for(let j = i+1; j < prices.length; j++){
            const cur = prices[j]
            answer[i]++
            if(target > cur) break
        }
    }
    
    return answer
}
