"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";
import { useKrs } from "../context/KrsContext";

const BATAS_SKS = 24;
const API_URL = "http://localhost:8000";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [status, setStatus] = useState("Memuat mata kuliah...");
  const { pilihan, total, dispatch } = useKrs();

  useEffect(() => {
    fetch(`${API_URL}/matkul`)
      .then((response) => {
        if (!response.ok) throw new Error("Gagal mengambil data");
        return response.json();
      })
      .then((data) => {
        const semester3 = [
  "IF25-22018",
  "IF25-12006",
  "IF25-12005",
];

setMatkul(data.filter((item) => semester3.includes(item.kode)));
        setStatus("");
      })
      .catch(() => setStatus("Gagal memuat mata kuliah. Coba lagi."));
  }, []);

  function ambilMataKuliah(mataKuliah) {
    if (total + mataKuliah.sks > BATAS_SKS) return;
    dispatch({ type: "TAMBAH", payload: mataKuliah });
  }

  return (
    <main>
      <h1>Mata kuliah</h1>
      <p>Total SKS diambil: <strong>{total}</strong> / {BATAS_SKS}</p>
      {total >= BATAS_SKS && <p role="alert">Batas SKS tercapai.</p>}
      {status && <p role="status">{status}</p>}
      {matkul.map((mataKuliah) => (
        <KartuMatkul
          key={mataKuliah.kode}
          {...mataKuliah}
          onAmbil={ambilMataKuliah}
          terpilih={pilihan.some((item) => item.kode === mataKuliah.kode)}
          batasTercapai={total + mataKuliah.sks > BATAS_SKS}
        />
      ))}
    </main>
  );
}
