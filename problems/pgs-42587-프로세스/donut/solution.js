function solution(priorities, location) {
    let answer = 0
    const targetP = priorities[location]
    let lastIndex = 0;
    
    const vistied = new Array(priorities.length).fill(false)
    
    // for(let i = 9; i > 0; i--){
    for(const i of [...(new Set([...priorities]))].sort((a, b) => b-a)){
        // console.log("find", i)
        // console.log(answer)
        let cur = lastIndex
        while(1){
            // console.log("cur", cur)
            // console.log("value", priorities[cur])
            if(!vistied[cur]){
                if(priorities[cur] == i) {
                    answer++
                    vistied[cur] = true
                    lastIndex = cur
                    // console.log(location == cur)
                    if(location == cur) return answer
                }
            }
            if(cur == priorities.length-1) cur = 0
            else cur++
            if(cur == lastIndex) break;
        }
        // console.log()
    }
    
    return answer
}
