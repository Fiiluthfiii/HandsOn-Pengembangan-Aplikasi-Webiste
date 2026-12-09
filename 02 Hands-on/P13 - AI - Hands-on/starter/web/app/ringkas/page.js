"use client";
import { useRef, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8001";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState(null);
  const [hasilTeks, setHasilTeks] = useState("");
  const [statusPesan, setStatusPesan] = useState("");
  const [galat, setGalat] = useState("");
  const controller = useRef(null);

  async function kirim(e) {
    e.preventDefault();
    setGalat("");
    setHasil(null);
    controller.current = new AbortController();
    setStatusPesan("Sedang meringkas (biasanya selesai dalam beberapa detik)...");

    try {
      const response = await fetch(`${API_URL}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: controller.current.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(response.status === 502
          ? "Model AI gagal menghasilkan Ringkasan yang valid."
          : data.detail ?? `Permintaan gagal (${response.status}).`);
      }
      setHasil(data);
      setHasilTeks(`${data.poin.map((poin, index) => `${index + 1}. ${poin}`).join("\n")}\nKategori: ${data.kategori}`);
      setStatusPesan("Ringkasan selesai.");
    } catch (error) {
      if (error.name === "AbortError") setStatusPesan("Permintaan dibatalkan.");
      else {
        setStatusPesan("");
        setGalat(error.message);
      }
    } finally {
      controller.current = null;
    }
  }

  function batalkan() {
    controller.current?.abort();
  }

  return (
    <main>
      <h1>Ringkas pengumuman</h1>
      <p>Tempel pengumuman kampus dengan panjang 50–4.400 karakter.</p>
      <form onSubmit={kirim}>
        <label htmlFor="teks">Teks pengumuman</label>
        <textarea
          id="teks"
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          minLength={50}
          maxLength={4400}
          rows={10}
          required
        />
        <p>{teks.length}/4400 karakter</p>
        <button type="submit" disabled={Boolean(controller.current) || teks.length < 50}>
          Ringkas
        </button>
        <button type="button" onClick={batalkan} disabled={!controller.current}>
          Batalkan
        </button>
      </form>
      {statusPesan && <p role="status">{statusPesan}</p>}
      {galat && <p role="alert">{galat}</p>}
      {hasil && (
        <section aria-label="Hasil ringkasan">
          <h2>Hasil ringkasan</h2>
          <p><strong>Dibuat AI</strong> — hasil ini tetap perlu diperiksa kembali.</p>
          <label htmlFor="hasil">Ringkasan yang dapat diedit</label>
          <textarea
            id="hasil"
            rows={8}
            value={hasilTeks}
            onChange={(e) => setHasilTeks(e.target.value)}
          />
        </section>
      )}
    </main>
  );
}
