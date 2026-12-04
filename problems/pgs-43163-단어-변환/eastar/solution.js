function solution(begin, target, words) {
    // 두 단어가 한 글자만 다른 글자인지 체크해주는 함수
    function isConnectWord(a,b) {
        const length = a.length;
        var sameCount = 0;
        for (let i=0; i<length; i++) {
            if (a[i] === b[i]) {
                sameCount += 1;
            }
        }
        return sameCount === length-1 ? true : false;
    }
    // begin부터 시작해서, words에서 연결된 단어들을 찾아가며 target에 닿는지 보자.
    // target 없으면 바로 끝
    const targetIndex = words.indexOf(target)
    if (targetIndex === -1) return 0;

    const length = words.length;

    // begin이 words에 없다는 말은 없는데, 일단 그냥 끝에 추가하겠음. BFS로 할거라 words에 begin이 있다고 해도, begin을 queue에 다시 넣고 시작하려고 해봤자 visit에 연결된놈들이 1로 변경되어있어서 알아서 무시할거임.
    const visit = new Array(length+1).fill(0);

    const q = [{value: begin, index: length, count: 0}]

    while(q.length > 0) {
        const {value, index, count} = q.shift();
        // console.log(`value : ${value} 시작 index : ${index} count : ${count}`)
        // target이 되면 종료
        if (value === target) return count;

        for (let i=0; i < length; i++) {
            if (visit[i] === 0 && isConnectWord(value, words[i])) {
                visit[i] = 1;
                q.push({value: words[i], index: i, count: count+1})
            }
        }
    }

    return 0;
}
