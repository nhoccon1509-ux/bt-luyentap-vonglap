let h = 5; // Chiều cao tam giác

console.log("1. Góc vuông dưới - trái:");
for (let i = 1; i <= h; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) row += "* ";
    console.log(row);
}

console.log("\n2. Góc vuông trên - trái:");
for (let i = h; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) row += "* ";
    console.log(row);
}

console.log("\n3. Góc vuông dưới - phải:");
for (let i = 1; i <= h; i++) {
    let row = "";
    for (let j = 1; j <= h - i; j++) row += "  "; // Khoảng trắng
    for (let j = 1; j <= i; j++) row += "* ";
    console.log(row);
}

console.log("\n4. Góc vuông trên - phải:");
for (let i = h; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= h - i; j++) row += "  "; // Khoảng trắng
    for (let j = 1; j <= i; j++) row += "* ";
    console.log(row);
}