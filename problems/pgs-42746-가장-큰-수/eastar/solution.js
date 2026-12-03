function solution(numbers) {
    let answer = numbers.map(String).toSorted((a,b) => a+b < b+a ? 1 : -1).reduce((a,b) => a+b, '');
    // console.log(numbers.map(String).toSorted((a,b) => a+b < b+a ? 1 : -1));

    return answer[0] === '0' ? '0' : answer;
}
