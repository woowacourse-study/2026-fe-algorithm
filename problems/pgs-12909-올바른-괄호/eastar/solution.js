function solution(s){
    var answer = 0;

    for (const e of s) {
        if (answer < 0 ) {
            return false;
        }

        if (e === '(') {
            answer += 1;
        } else {
            answer -= 1;
        }
    }

    return answer === 0;
}
