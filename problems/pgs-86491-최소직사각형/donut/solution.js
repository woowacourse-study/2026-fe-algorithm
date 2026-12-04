function solution(sizes) {
    let xMax = 0;
    let yMax = 0
    sizes.forEach(([x, y]) => {
        if(xMax < Math.max(x, y)) {
            xMax = Math.max(x, y)
        }
        if(yMax < Math.min(x, y)){
            yMax = Math.min(x, y)
        }
    })
    
    return xMax * yMax
}
