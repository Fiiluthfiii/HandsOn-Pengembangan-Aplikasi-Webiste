const A = 4;
const B = 4;

function hurufDari(nilai) {
  if (nilai >= 80) return "A";
  if (nilai >= 70) return "B";
  if (nilai >= 60) return "C";
  if (nilai >= 50) return "D";
  return "E";
}

console.log(`Nilai ${70 + A}: ${hurufDari(70 + A)}`);
console.log(`Nilai ${59 + B}: ${hurufDari(59 + B)}`);

const kelipatanTiga = [];
for (let angka = 1; angka <= 10 + A; angka += 1) {
  if (angka % 3 === 0) {
    kelipatanTiga.push(angka);
  }
}
console.log("Bilangan 1 sampai 14 yang habis dibagi 3:", kelipatanTiga);
console.log("Jumlah bilangan:", kelipatanTiga.length);

const matkul = [
  { nama: "Pengembangan Aplikasi Web", sks: 3 },
  { nama: "Basis Data", sks: 3 },
  { nama: "Pemrograman JavaScript", sks: 3 },
  { nama: "Rekayasa Perangkat Lunak", sks: 3 },
];

function totalSks(daftar) {
  return daftar.reduce((total, mataKuliah) => total + mataKuliah.sks, 0);
}

const daftarMatkul = document.querySelector("#matkul");
const total = document.querySelector("#total");

matkul.forEach((mataKuliah) => {
  const item = document.createElement("li");
  item.textContent = `${mataKuliah.nama} (${mataKuliah.sks} SKS)`;
  daftarMatkul.appendChild(item);
});
total.textContent = totalSks(matkul);

const form = document.querySelector("#form-tugas");
const isian = document.querySelector("#isian");
const daftar = document.querySelector("#daftar");
const pesan = document.querySelector("#pesan");
const judul = document.querySelector("#judul");
const penyimpanan = "daftar-tugas-firman";
let tugas = JSON.parse(localStorage.getItem(penyimpanan) || "[]");

function simpanTugas() {
  localStorage.setItem(penyimpanan, JSON.stringify(tugas));
}

function perbaruiJudul() {
  const belumSelesai = tugas.filter((item) => !item.selesai).length;
  judul.textContent = `Tugas (${belumSelesai} belum selesai)`;
}

function tampilkanTugas() {
  daftar.replaceChildren();

  tugas.forEach((item, index) => {
    const baris = document.createElement("li");
    const teks = document.createElement("span");
    const hapus = document.createElement("button");

    teks.textContent = item.nama;
    teks.classList.toggle("selesai", item.selesai);
    teks.addEventListener("click", () => {
      item.selesai = !item.selesai;
      simpanTugas();
      tampilkanTugas();
    });

    hapus.type = "button";
    hapus.textContent = "x";
    hapus.setAttribute("aria-label", `Hapus tugas ${item.nama}`);
    hapus.addEventListener("click", () => {
      tugas.splice(index, 1);
      simpanTugas();
      tampilkanTugas();
    });

    baris.append(teks, hapus);
    daftar.appendChild(baris);
  });

  perbaruiJudul();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const namaTugas = isian.value.trim();

  if (!namaTugas) {
    pesan.textContent = "Tugas belum diisi";
    isian.focus();
    return;
  }

  tugas.push({ nama: namaTugas, selesai: false });
  simpanTugas();
  tampilkanTugas();
  form.reset();
  isian.focus();
});

isian.addEventListener("input", () => {
  pesan.textContent = "";
});

tampilkanTugas();
