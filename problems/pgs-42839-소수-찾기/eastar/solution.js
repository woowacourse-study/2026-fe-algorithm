function solution(numbers) {
    var answer = 0;

    const numbersArray = numbers.split(""); // ["1", "7"]
    // console.log(numbersArray);
    // console.log(numbersArray[0] + numbersArray[1]);
    const length = numbers.length;
    const primes = new Set();

    function isPrime(n) {
        if (n == 0 || n == 1) return false;
        for (let i=2; i * i <= n; i++) {
            if (n%i === 0) return false;
        }
        return true;
    }

    function dfs(now, indexes) {
        for (let i=0; i < length; i++) {
            if (indexes.includes(i)) continue;
            const nextNumber = now + numbersArray[i];
            const nextIndexes = [...indexes, i];
            const test = Number(nextNumber);
            if(!primes.has(test) && isPrime(test)) {
                primes.add(test);
                answer += 1;
            }
            dfs(nextNumber, nextIndexes);
        }
    }

    //
    dfs("", []);

    return answer;
}
