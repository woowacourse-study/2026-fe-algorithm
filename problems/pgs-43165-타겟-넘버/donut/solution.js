function solution(numbers, target) {
    
    const output = new Set()
    let answer = 0
    let visited = new Array(numbers.length).fill(false)
    
    function dfs(depth, M){
        if(depth == M){
            // console.log("output", output)
            let sum = 0
            for(let i = 0; i < numbers.length; i++){
                if(output.has(i)){
                    sum -= numbers[i]
                    continue
                }
                else sum += numbers[i]
            }
            // console.log("sum", sum)
            if(sum == target){
                answer++
                // console.log("answer ++", answer)
                // console.log()
            }
            return;
        }
        
        numbers.forEach((_, i) => {
            if(visited[i]) return;
            if(output.size > 0 && [...output].at(-1) > i) return;
            visited[i] = true;
            output.add(i)
            dfs(depth+1, M)
            output.delete(i)
            visited[i] = false
        })
    }
    
    for(let i = 0; i < numbers.length; i++){
        dfs(0, i);
    }
    
    return answer
}
