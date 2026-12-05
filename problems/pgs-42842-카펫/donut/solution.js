function solution(brown, yellow) {
    const yellowXpY = (brown - 4)/2
    
    
    for(let i = 1; i < yellowXpY; i++){
        if(i * (yellowXpY-i) == yellow) return [yellowXpY-i + 2, i+2]
    }
}
