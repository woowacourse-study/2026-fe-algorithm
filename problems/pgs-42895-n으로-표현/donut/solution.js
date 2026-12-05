function solution(N, number) {
    // N = 5; number = 12
    const arr = new Array(9).fill(null).map(() => new Set())
    
    for(let i = 0; i < number.toString().length; i++){
        const str = []
        for(let j = 0; j <= i; j++){
            str.push(1)
        }
        arr[str.length].add(BigInt(+str.join("") * N))
    }
    
    for(let i = 0; i < arr.length; i++){ // i 번의 계산
        const as = [...arr[i]]
        // console.log("as", as)
        for(let j = 0; j < arr.length; j++){
            if(i + j >= arr.length) continue;
            const bs = [...arr[j]]
            // console.log("bs", bs)
            for(let k = 0; k < as.length; k++){
                const a = as[k]
                // console.log("a", a)
                for(let l = 0; l < bs.length; l++){
                    const b = bs[l]
                    // console.log("b", b)
                    
                    const res1 = a + bs[l]
                    const res2 = a - bs[l]
                    const res3 = a / bs[l]
                    // const res4 = a % bs[l]
                    const res5 = a * bs[l]

                    if(res1 > 0) arr[i + j].add(res1)
                    if(res2 > 0) arr[i + j].add(res2)
                    if(res3 > 0) arr[i + j].add(res3)
                    // if(res4 > 0) arr[i + j].add(res4)
                    if(res5 > 0) arr[i + j].add(res5)
                    // if(res1 == number || res2 == number || res3 == number || res4 == number) return i + j
                }
            }
        }
    }
    
    // console.log(arr)
    const target = BigInt(number)
    for(let i =0; i < arr.length; i++){
        const set = arr[i]
        if(set.has(target)) return i
    }
    
    return -1
}
