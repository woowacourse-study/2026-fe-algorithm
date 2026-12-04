function solution(array, commands) {
    var answer = [];
    for (const command of commands) {
        // console.log([...array].slice(command[0]-1, command[1]).toSorted());
        const target = [...array].slice(command[0]-1, command[1]).toSorted((a,b) => a-b)[command[2]-1];
        answer.push(target);
    }
    return answer;
}
