function inHinhChuNhatRong(chieuRong, chieuCao) {
    for (let i = 1; i <= chieuCao; i++) {
        let row = "";
        for (let j = 1; j <= chieuRong; j++) {
            // Nếu ở viền ngoài cùng thì in dấu *, ở trong in khoảng trắng
            if (i === 1 || i === chieuCao || j === 1 || j === chieuRong) {
                row += "* ";
            } else {
                row += "  ";
            }
        }
        console.log(row);
    }
}

// Chạy thử với kích thước 7x4
inHinhChuNhatRong(7, 4);