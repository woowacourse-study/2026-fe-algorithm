function solution(rectangle, characterX, characterY, itemX, itemY) {
    // 테두리 좌표 모아서 2차원 배열 만들고 갈 수 있는 양쪽 길을 따라간다.
    // js는 array 하나 만들기 힘드네 ㅡㅡ 진짜 짱난다
    // 와 배열 2배로 늘리는거 생각 못함.
    const route = Array.from({length: 102}, () => new Array(102).fill(0));

    function isPossiblePoint(point, rects) {
        const [x,y] = point;
        for (const rect of rects) {
            const [a,b,c,d] = rect;
            const [mx,my,Mx,My] = [a*2,b*2,c*2,d*2]
            if (mx < x && x < Mx && my < y && y < My) return false;
        }

        return true;
    }

    for (const rect of rectangle) {
        const [a,b,c,d] = rect;
        const [mx,my,Mx,My] = [a*2,b*2,c*2,d*2]
        for (let i=mx; i <= Mx; i++) {
            if (isPossiblePoint([i,my], rectangle)) {
                route[i][my] = 1;
            }
            if (isPossiblePoint([i,My], rectangle)) {
                route[i][My] = 1;
            }
        }
        for (let j=my; j <= My; j++) {
            if (isPossiblePoint([mx,j], rectangle)) {
                route[mx][j] = 1;
            }
            if (isPossiblePoint([Mx,j], rectangle)) {
                route[Mx][j] = 1;
            }
        }
    }
    // console.log(route);

    const q = [[characterX * 2, characterY * 2, 0]]

    while(q.length > 0) {
        const [x,y,count] = q.shift();
        if (x === itemX * 2 && y === itemY * 2) return count;

        if (route[x+1][y] === 1) {
            route[x+1][y] = 0;
            route[x+2][y] = 0;
            q.push([x+2,y,count+1]);

        }
        if (route[x-1][y] === 1) {
            route[x-1][y] = 0;
            route[x-2][y] = 0;
            q.push([x-2,y,count+1]);
        }
        if (route[x][y+1] === 1) {
            route[x][y+1] = 0;
            route[x][y+2] = 0;
            q.push([x,y+2,count+1]);
        }
        if (route[x][y-1] === 1) {
            route[x][y-1] = 0;
            route[x][y-2] = 0;
            q.push([x,y-2,count+1]);
        }
    }

    return -1;
}
