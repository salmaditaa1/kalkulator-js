let angka1 = parseFloat(prompt("Masukkan angka pertama:")); // Mengambil input angka pertama dari user
let operator = prompt("Masukkan operator (+, -, *, /):"); // Mengambil operator dari user, dan user diberi pilihan operator (+, -, *, /),
let angka2 = parseFloat(prompt("Masukkan angka kedua:"));// Mengambil input angka kedua dari user

let hasil; // untuk menyimpan hasil

// Percabangan untuk menentukan operasi
if (operator === "+") {
    hasil = angka1 + angka2; // Penjumlahan
} else if (operator === "-") {
    hasil = angka1 - angka2; // Pengurangan
} else if (operator === "*") {
    hasil = angka1 * angka2; // Perkalian
} else if (operator === "/") {
    hasil = angka1 / angka2; // Pembagian
} else {
    hasil = "Operator tidak valid"; // keterangan jika operator salah
}
alert("Hasil: " + hasil);```````` // Menampilkan hasil ke layar