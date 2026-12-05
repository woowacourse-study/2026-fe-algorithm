// 2310 -> 
function solution(begin, target, words) {
    let answer = 0;
    let find = false
    
    function checkIsNextWord(a, b){
        let count = 0;
        for(let i = 0; i < a.length; i++){
            if(a[i] !== b[i]) count++
            if(count > 1) return false
        }
        return count == 1
    }
    
    function bfs(start){
        const visited = new Set()
        const q = [{node : start, dist : 0}]
        let head = 0;
        
        while(head < q.length){
            const {node, dist} = q[head++]
            visited.add(node)
            if(node == target) {
                return dist
            }
            
            // console.log(node)
            
            // console.log(words
            //     .filter((w) => !visited.has(w) && checkIsNextWord(node, w)))
            
            words
                .filter((w) => !visited.has(w) && checkIsNextWord(node, w))
                .forEach((w) => q.push({node : w, dist: dist+1}))
        }
        return 0
    }
    
    return bfs(begin)
}
