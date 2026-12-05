function solution(people, limit) {
    var answer = 0;
    const arr = people.sort((a, b)=> b - a)
    
    let a = 0
    let b = arr.length-1
    
    while(a <= b){
        if(arr[a] + arr[b] <= limit){
            a++
            b--
            answer++
            continue;
        }
        a++
        answer++
    }
    
    return answer;
}
