function solution(number, k) {
    let curnumber = number
    let stack = [curnumber[0]]
    
    let kcount = 0;
    let index = 1;
    
    while(1){
        // console.log(index)
        // console.log(kcount)
        // console.log(+kcount == +k+1)
        // console.log(stack)
        if(+kcount == +k) {
            for(let j = index; j < curnumber.length; j++){
                stack.push(curnumber[j])
            }
            return stack.join("")
        }
        if(index == curnumber.length){
            return stack.join("").slice(0, number.length-k)
        }
        // if(+stack[stack.length-1] < curnumber[index]){
        //     stack.pop()
        //     stack.push(curnumber[index])
        //     kcount++
        // }
        while(+stack[stack.length-1] < curnumber[index] && kcount < k){
            stack.pop()
            kcount++
        }
        stack.push(curnumber[index])
        // console.log(stack)
        index++
        // console.log()
    }
    // return stack.join("")
}
