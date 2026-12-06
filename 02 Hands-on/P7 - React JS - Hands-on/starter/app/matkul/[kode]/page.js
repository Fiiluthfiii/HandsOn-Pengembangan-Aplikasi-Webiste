import Link from "next/link";
import dataMatkul from "../../../public/matkul.json";

export default async function DetailMatkul({ params }) {
  const { kode } = await params;
  const mataKuliah = dataMatkul.find((item) => item.kode === kode);

  if (!mataKuliah) {
    return (
      <main>
        <h1>Mata kuliah tidak ditemukan</h1>
        <Link href="/">Kembali ke daftar</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>{mataKuliah.nama}</h1>
      <p>Kode: {mataKuliah.kode}</p>
      <p>Beban studi: {mataKuliah.sks} SKS</p>
      <Link href="/">Kembali ke daftar mata kuliah</Link>
    </main>
  );
}
