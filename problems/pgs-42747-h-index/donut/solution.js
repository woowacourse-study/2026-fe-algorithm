function solution(citations) {
    const sorted = citations.sort((a, b) => b - a)
    // const sorted = 9999
    
    for(let i = 0; i < sorted.length; i++){
        if(sorted[i] < i+1) return i
    }
    
    return sorted.length
    
}
