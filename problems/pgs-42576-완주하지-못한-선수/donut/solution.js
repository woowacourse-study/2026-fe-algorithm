function solution(participant, completion) {
    const map = new Map()
    
    participant.forEach((p) => {
        if(map.has(p)) return map.set(p, map.get(p) + 1)
        map.set(p, 1)
    })
    
    // console.log(map)
    completion.forEach((c) => {
        // console.log(map)
        const count = map.get(c)
        const newCount = count - 1
        if(newCount == 0) return map.delete(c)
        map.set(c, newCount)
    })
    
    // console.log(map)
    
    return [...map.keys()][0]
}
