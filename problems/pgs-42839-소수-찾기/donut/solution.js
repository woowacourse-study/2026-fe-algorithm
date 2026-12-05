function solution(numbers) {
    const numArr = numbers.split("").map(Number)
    
    const visited = new Array(numbers.length).fill(false)
    const result = new Set()
    const output = []
    
    function dfs(depth, M){
        if(depth == M){
            result.add(+([...output].join("")))
            return;
        }
        
        for(let i = 0; i < numArr.length; i++){
            const n = numArr[i]
            if(!visited[i]){
                visited[i] = true;
                output.push(n)
                dfs(depth+1, M)
                output.pop()
                visited[i] = false
            }
        }
    }
    
    for(let i = 1; i <= numArr.length; i++){
        dfs(0, i)
    }
    
    return [...result].filter((n) => {
        if(n < 2) return false;
        if(n == 2) return true;
        if(n == 3) return true;
        
        const rn = Math.sqrt(n);
        for(let i = 2; i <= rn; i++){
            if(n % i == 0) return false;
        }
        
        return true;
    }).length
}

