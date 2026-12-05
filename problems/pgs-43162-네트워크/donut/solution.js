function solution(n, computers) {
    let answer = 0;
    const visited = new Set()
    function dfs(graph, node, visited){
        // console.log(node)
        visited.add(node)
        
        graph[node].forEach((linked, index) => {
            if(linked == 0) return;
            if(!visited.has(index)){
                dfs(graph, index, visited)
            }
        })
    }
    
    for(let i = 0; i < n; i++){
        // console.log("i", i)
        if(!visited.has(i)){
            dfs(computers, i, visited)
            answer++
        }
    }
    
    return answer
}
