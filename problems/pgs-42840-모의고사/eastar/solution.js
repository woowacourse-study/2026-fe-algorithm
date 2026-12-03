function solution(answers) {
    var answer = [];
    const score = [0,0,0];
    const second = [1,3,4,5];
    const third = [3,1,2,4,5];
    for (let i = 0; i < answers.length; i++) {
        // 1번 수포자가 맞춘거
        if (answers[i] % 5 === (i+1) % 5) {
            score[0] += 1;
        }

        // 2번
        // 인덱스가 짝수면 2인지 체크
        if (i%2 === 0) {
            if (answers[i] === 2) {
                score[1] += 1;
            }
        // 인덱스가 홀수면 1,3,4,5 순서대로. second 배열 이용.
        } else {
            const index = ((i-1) / 2) % 4;
            if (second[index] === answers[i]) {
                score[1] += 1;
            }
        }

        // 3번
        if (i%2 === 0) {
            const index = (i/2) % 5;
            if (third[index] === answers[i]) {
                score[2] += 1;
            }
        } else {
            const index = ((i-1) / 2) % 5;
            if (third[index] === answers[i]) {
                score[2] += 1;
            }
        }
    }

    // 최고 득점자 배열에 넣기
    var maxScore = Math.max(...score);
    for (let i=0; i < score.length; i++){
        if (score[i] === maxScore) {
            answer.push(i+1);
        }
    }

    return answer;
}
