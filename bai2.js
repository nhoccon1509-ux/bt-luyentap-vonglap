function tinhGiaiThua(n) {
    if (n < 0 || !Number.isInteger(n)) {
        console.log("Vui lòng nhập một số nguyên dương hợp lệ!");
        return;
    }

    let giaiThua = 1;
    let i = 1;
    
    while (i <= n) {
        giaiThua *= i;
        i++;
    }

    console.log(`${n}! = ${giaiThua}`);
}

// Chạy thử
tinhGiaiThua(5); // Kết quả: 120