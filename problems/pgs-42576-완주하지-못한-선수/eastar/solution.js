function solution(participant, completion) {
    var answer = '';
    const complMap = new Map();
    for (let i = 0; i < completion.length; i++) {
        complMap.has(completion[i]) ? complMap.set(completion[i], complMap.get(completion[i]) +1) : complMap.set(completion[i], 1);
    }
    for (let i=0; i < participant.length; i++) {
        if (!complMap.has(participant[i]) || complMap.get(participant[i]) === 0) {
            answer = participant[i];
            break;
        }
        complMap.set(participant[i], complMap.get(participant[i]) - 1);
    }
    return answer;
}
