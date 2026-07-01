function inHinhTraiTim() {
    let n = 6; // Độ lớn của trái tim
    let ketQua = "";

    // 1. Phần vòm phía trên
    for (let i = n / 2; i <= n; i += 2) {
        // Khoảng trắng trước vòm thứ nhất
        for (let j = 1; j < n - i; j += 2) ketQua += " ";
        // Vòm thứ nhất
        for (let j = 1; j <= i; j++) ketQua += "*";
        // Khoảng trắng giữa 2 vòm
        for (let j = 1; j <= n - i; j++) ketQua += " ";
        // Vòm thứ hai
        for (let j = 1; j <= i; j++) ketQua += "*";
        
        ketQua += "\n";
    }

    // 2. Phần nhọn phía dưới (Tam giác ngược)
    for (let i = n; i >= 1; i--) {
        // Khoảng trắng lề
        for (let j = i; j < n; j++) ketQua += " ";
        // In các dấu sao tạo hình tam giác nhọn dần
        for (let j = 1; j <= (i * 2) - 1; j++) ketQua += "*";
        
        ketQua += "\n";
    }

    console.log(ketQua);
}

// Chạy thử
inHinhTraiTim();