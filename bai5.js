function tinhLaiKep(soTienBanDau, soThang, laiSuatHangThang) {
    let soTienHienTai = soTienBanDau;

    for (let thang = 1; thang <= soThang; thang++) {
        let tienLaiThangNay = soTienHienTai * laiSuatHangThang;
        soTienHienTai += tienLaiThangNay; // Lãi mẹ đẻ lãi con
    }

    let tongTienLai = soTienHienTai - soTienBanDau;

    console.log(`Số tiền gốc ban đầu: ${soTienBanDau.toLocaleString()} VNĐ`);
    console.log(`Tổng số tiền (gốc + lãi) sau ${soThang} tháng: ${soTienHienTai.toFixed(2).toLocaleString()} VNĐ`);
    console.log(`Tổng tiền lãi nhận được: ${tongTienLai.toFixed(2).toLocaleString()} VNĐ`);
}

// Chạy thử: Gửi 100.000.000đ trong 12 tháng, lãi suất 0.5%/tháng (0.005)
tinhLaiKep(100000000, 12, 0.005);