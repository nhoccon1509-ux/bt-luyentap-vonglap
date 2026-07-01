function inFibonacci(n) {
    let t1 = 0, t2 = 1, nextTerm;
    let ketQua = [];

    for (let i = 1; i <= n; i++) {
        if (i === 1) {
            ketQua.push(t1);
            continue;
        }
        if (i === 2) {
            ketQua.push(t2);
            continue;
        }
        nextTerm = t1 + t2;
        t1 = t2;
        t2 = nextTerm;
        ketQua.push(nextTerm);
    }
    console.log(`Dãy ${n} số Fibonacci là: ` + ketQua.join(", "));
}

// Chạy thử với 10 số
inFibonacci(10);