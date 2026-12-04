function solution(maps) {
    var answer = -1;
    const n = maps.length;
    const m = maps[0].length;

    const visit = maps.map((row) => [...row]);
    const queue = [{x:0, y:0, count:1}];
    visit[0][0] = 0;

    while(queue.length > 0) {
        const {x,y,count} = queue.shift();

        // 도착시 return
        if (x === n-1 && y === m-1) {
            return count;
        }

        if (x + 1 < n && visit[x+1][y] === 1) {
            visit[x+1][y] = 0
            queue.push({x:x+1,y:y,count:count+1});
        }
        if (y + 1 < m && visit[x][y+1] === 1) {
            visit[x][y+1] = 0
            queue.push({x:x,y:y+1,count:count+1});
        }
        if (x - 1 >= 0 && visit[x-1][y] === 1) {
            visit[x-1][y] = 0
            queue.push({x:x-1,y:y,count:count+1});
        }
        if (y - 1 >= 0 && visit[x][y-1] === 1) {
            visit[x][y-1] = 0
            queue.push({x:x,y:y-1,count:count+1});
        }


    }


    return answer;
}
