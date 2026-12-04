function solution(genres, plays) {
    var answer = [];
    const map = new Map();
    for (let i=0; i < genres.length; i++) {
        const playCount = plays[i]
        if (map.get(genres[i])) {
            var total = map.get(genres[i])[0];
            total += playCount
            map.set(genres[i], [total, ...map.get(genres[i]).splice(1), [i,playCount]])
        } else {
            map.set(genres[i], [playCount, [i,playCount]] )
        }

    }

    const newList = [...map.values()].toSorted((a,b) => b[0] - a[0])
    for (const e of newList ) {
        const sorted = e.splice(1).toSorted((a,b) => b[1] - a[1]);
        if (sorted.length >=2) {
            answer.push(sorted[0][0]);
            answer.push(sorted[1][0]);
        } else {
            answer.push(sorted[0][0]);
        }
    }
    return answer;
}
