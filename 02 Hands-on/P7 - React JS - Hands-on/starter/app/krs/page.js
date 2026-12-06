"use client";

import { useEffect, useState } from "react";
import { useKrs } from "../../context/KrsContext";

const kosong = { kode: "", nama: "", sks: "" };

export default function HalamanKrs() {
  const [matkul, setMatkul] = useState([]);
  const [form, setForm] = useState(kosong);
  const [error, setError] = useState({});
  const { pilihan, dispatch } = useKrs();

  useEffect(() => {
    fetch("/matkul.json")
      .then((response) => response.json())
      .then(setMatkul)
      .catch(() => setMatkul([]));
  }, []);

  function ubahForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setError({ ...error, [event.target.name]: "" });
  }

  function tambah(event) {
    event.preventDefault();
    const kesalahan = {};
    if (!form.kode.trim()) kesalahan.kode = "Kode wajib diisi.";
    if (!form.nama.trim()) kesalahan.nama = "Nama mata kuliah wajib diisi.";
    if (!form.sks || Number(form.sks) < 1 || Number(form.sks) > 6) {
      kesalahan.sks = "SKS harus berupa angka 1 sampai 6.";
    }

    if (Object.keys(kesalahan).length > 0) {
      setError(kesalahan);
      return;
    }

    const mataKuliahBaru = { ...form, sks: Number(form.sks) };
    setMatkul([...matkul, mataKuliahBaru]);
    dispatch({ type: "TAMBAH", payload: mataKuliahBaru });
    setForm(kosong);
    setError({});
  }

  return (
    <main>
      <h1>Kartu Rencana Studi</h1>
      <table>
        <thead>
          <tr><th>Kode</th><th>Mata kuliah</th><th>SKS</th></tr>
        </thead>
        <tbody>
          {matkul.map((item) => (
            <tr key={item.kode}>
              <td>{item.kode}</td><td>{item.nama}</td><td>{item.sks}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2>Tambah mata kuliah</h2>
      <form onSubmit={tambah} noValidate>
        <div className="form-row">
          <label htmlFor="kode">Kode</label>
          <input id="kode" name="kode" value={form.kode} onChange={ubahForm} />
          <span className="field-error">{error.kode}</span>
        </div>
        <div className="form-row">
          <label htmlFor="nama">Nama mata kuliah</label>
          <input id="nama" name="nama" value={form.nama} onChange={ubahForm} />
          <span className="field-error">{error.nama}</span>
        </div>
        <div className="form-row">
          <label htmlFor="sks">SKS</label>
          <input id="sks" name="sks" type="number" value={form.sks} onChange={ubahForm} />
          <span className="field-error">{error.sks}</span>
        </div>
        <button type="submit">Tambah</button>
      </form>
      <p>Mata kuliah yang diambil: {pilihan.length}</p>
    </main>
  );
}
