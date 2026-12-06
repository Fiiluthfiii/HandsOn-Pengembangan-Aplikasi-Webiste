import { MataKuliah, Praktikum, totalSks } from "./matkul.js";

const tombolMuat = document.querySelector("#muat");
const status = document.querySelector("#status");
const daftar = document.querySelector("#daftar");
const total = document.querySelector("#total");

function buatMataKuliah(data) {
  if (data.lab) {
    return new Praktikum(data.nama, data.sks, data.lab);
  }

  return new MataKuliah(data.nama, data.sks);
}

async function muatData() {
  tombolMuat.disabled = true;
  status.textContent = "Memuat...";
  daftar.replaceChildren();

  try {
    const respons = await Promise.all([
      fetch("data/matkul.json"),
      fetch("data/dosen.json"),
    ]);

    const gagal = respons.find((item) => !item.ok);
    if (gagal) {
      throw new Error(`HTTP ${gagal.status}`);
    }

    const [dataMatkul, dataDosen] = await Promise.all(
      respons.map((item) => item.json()),
    );
    const daftarMatkul = dataMatkul.matkul.map(buatMataKuliah);

    daftarMatkul.forEach((mataKuliah) => {
      const item = document.createElement("li");
      const dosen = dataDosen.dosen[mataKuliah.nama] || "Dosen belum ditentukan";
      item.textContent = `${mataKuliah.label()} | Dosen: ${dosen}`;
      daftar.appendChild(item);
    });

    total.textContent = totalSks(daftarMatkul);
    status.textContent = `Berhasil memuat ${daftarMatkul.length} mata kuliah.`;
  } catch (error) {
    status.textContent = error.message === "HTTP 404"
      ? "Gagal memuat (404). Coba lagi."
      : "Gagal memuat data. Coba lagi.";
    console.error("Gagal memuat data:", error);
  } finally {
    tombolMuat.disabled = false;
  }
}

tombolMuat.addEventListener("click", muatData);
