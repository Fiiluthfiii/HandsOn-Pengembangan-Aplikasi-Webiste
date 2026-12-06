import Link from "next/link";
import styles from "./kartu.module.css";

export default function KartuMatkul({ kode, nama, sks, onAmbil, terpilih, batasTercapai }) {
  const tombolMati = terpilih || batasTercapai;

  return (
    <article className={styles.kartu}>
      <h2><Link href={`/matkul/${kode}`}>{nama}</Link></h2>
      <p>Kode: {kode}</p>
      <p>{sks} SKS</p>
      <button type="button" onClick={() => onAmbil({ kode, nama, sks })} disabled={tombolMati}>
        {terpilih ? "Sudah diambil" : "Ambil mata kuliah"}
      </button>
    </article>
  );
}
