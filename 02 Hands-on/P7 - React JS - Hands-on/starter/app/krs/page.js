"use client";

import { useEffect, useState } from "react";
import { useKrs } from "../../context/KrsContext";

const kosong = { kode: "", nama: "", sks: "" };
const API_URL = "http://localhost:8000";

export default function HalamanKrs() {
  const [matkul, setMatkul] = useState([]);
  const [form, setForm] = useState(kosong);
  const [error, setError] = useState({});
  const [pesan, setPesan] = useState("");
  const { pilihan, dispatch } = useKrs();

  useEffect(() => {
    fetch(`${API_URL}/matkul`)
      .then((response) => {
        if (!response.ok) throw new Error("Gagal mengambil data");
        return response.json();
      })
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
    setPesan("Mengirim data...");
    fetch(`${API_URL}/matkul`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Kunci": "rahasia-124140044",
      },
      body: JSON.stringify(mataKuliahBaru),
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          const detail = Array.isArray(data.detail) ? data.detail : [];
          const detailError = {};
          detail.forEach((item) => {
            const field = item.loc?.[1];
            if (field) detailError[field] = item.msg;
          });
          throw Object.assign(new Error(data.detail || "Gagal menyimpan data"), {
            fieldErrors: detailError,
          });
        }
        return data;
      })
      .then((data) => {
        setMatkul((daftar) => [...daftar, data]);
        dispatch({ type: "TAMBAH", payload: data });
        setForm(kosong);
        setError({});
        setPesan("Mata kuliah berhasil ditambahkan.");
      })
      .catch((requestError) => {
        setError({ ...requestError.fieldErrors, umum: requestError.message });
        setPesan("");
      });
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
      {pesan && <p role="status">{pesan}</p>}
      {error.umum && <p role="alert">{error.umum}</p>}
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
