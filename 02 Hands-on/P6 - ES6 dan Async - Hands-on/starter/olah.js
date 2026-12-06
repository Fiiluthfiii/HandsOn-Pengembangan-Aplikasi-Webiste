const nilai = [86, 54, 78, 91, 60];
const A = 4;
const B = 4;
nilai[nilai.length - 2] += A;
nilai[nilai.length - 1] += B;

const lulus = nilai.filter((angka) => angka >= 60);
const rataRata = nilai.reduce((total, angka) => total + angka, 0) / nilai.length;
const nilaiPlusLima = nilai.map((angka) => angka + 5);

console.log("Nilai setelah ditambah A dan B:", nilai);
console.log("Jumlah yang lulus:", lulus.length);
console.log("Rata-rata:", rataRata);
console.log("Nilai plus 5:", nilaiPlusLima);

const mhs = { nim: "124140127", nama: "Rani", sks: 20 };
const matkul = ["Web", "Mobile", "Basis Data"];
const { nama, sks } = mhs;
const [matkulPertama, matkulKedua] = matkul;

console.log(`Mahasiswa ${nama} mengambil ${sks} SKS.`);
console.log(`Mata kuliah pertama: ${matkulPertama}, mata kuliah kedua: ${matkulKedua}.`);
