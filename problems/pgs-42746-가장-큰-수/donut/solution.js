function solution(numbers) {
    const a = numbers.sort((a, b) => +`${b}${a}`- +`${a}${b}`).join("")
    return a.startsWith("0") ? "0" : a
}
