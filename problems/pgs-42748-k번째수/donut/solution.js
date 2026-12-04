function solution(array, commands) {
    const answer = []
    for(const [i, j, k] of commands){
        // console.log(array.slice(i-1, j).sort((a, b) => a- b))
        answer.push(array.slice(i-1, j).sort((a, b) => a - b)[k-1])
    }
    return answer
}
