function solution(answers) {
    const answer = []
    const scores = [0,0,0]
    
    const a = [1, 2, 3, 4, 5]
    const b = [2, 1, 2, 3, 2, 4, 2, 5]
    const c = [3, 3, 1, 1, 2, 2, 4, 4, 5, 5]

    for(let i = 0; i < answers.length; i++){
        const answer = answers[i]
        const aa = a[i % a.length]
        const bb = b[i % b.length]
        const cc = c[i % c.length]
        
        if(aa == answer) scores[0]++
        if(bb == answer) scores[1]++
        if(cc == answer) scores[2]++
    }
    
    const maxScore = Math.max(...scores)
    for(let i = 0;i < 3; i++){
        if(scores[i] == maxScore) answer.push(i+1)
    }
    return answer
}
