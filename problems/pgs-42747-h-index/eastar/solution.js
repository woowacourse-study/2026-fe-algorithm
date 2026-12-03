function solution(citations) {
    var answer = 0;
    // 큰 인용 횟수로 정렬
    const array = citations.toSorted((a,b) => b-a);
    // i 번째 인용 횟수가 i보다 크면 h로 설정 가능. 아니면 반환.
    for (let i=0; i < array.length; i++) {
        if (array[i] > i) {
            answer += 1;
        } else {
            break;
        }
    }

    return answer;
}
