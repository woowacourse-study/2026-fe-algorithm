function solution(phone_book) {
    var answer = true;
    const copy = phone_book.toSorted();
    for (let i = 0; i < copy.length - 1; i++) {
        if (copy[i+1].startsWith(copy[i])) {
            return false;
        }
    }
    return answer;
}
