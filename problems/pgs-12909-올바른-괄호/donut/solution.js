function solution(s){
    let answer = 0;

    for(const c of s){
        if(c == "(") answer++
        else answer--
        if (answer < 0) return false
    }
    
    return answer == 0
}
