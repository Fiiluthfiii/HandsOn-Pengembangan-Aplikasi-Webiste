-- 1. Data diri yang digunakan pada latihan.
INSERT INTO mahasiswa (nim, nama)
VALUES ('124140044', 'Firman Luthfiansyah')
ON CONFLICT (nim) DO UPDATE SET nama = EXCLUDED.nama;

-- Data mata kuliah semester 3 berdasarkan KHS.
INSERT INTO matkul (kode, nama, sks) VALUES
  ('IF25-22018', 'Teori Bahasa Formal dan Otomata', 3),
  ('IF25-12006', 'Matriks dan Ruang Vektor', 3),
  ('IF25-12005', 'Organisasi dan Arsitektur Komputer', 2)
ON CONFLICT (kode) DO UPDATE
SET nama = EXCLUDED.nama, sks = EXCLUDED.sks;

-- 2. Tambahkan tiga mata kuliah semester 3 ke KRS.
-- Hapus KRS semester 3 milik sendiri agar perintah aman dijalankan ulang.
DELETE FROM krs
WHERE mahasiswa_id = (SELECT id FROM mahasiswa WHERE nim = '124140044')
  AND semester = 3;

INSERT INTO krs (mahasiswa_id, matkul_id, semester)
SELECT m.id, mk.id, 3
FROM mahasiswa AS m
JOIN matkul AS mk ON mk.kode IN (
  'IF25-22018',
  'IF25-12006',
  'IF25-12005'
)
WHERE m.nim = '124140044';

-- 2. Tampilkan mata kuliah 3 SKS berdasarkan nama.
SELECT kode, nama, sks
FROM matkul
WHERE sks = 3
ORDER BY nama;

-- Ubah satu mata kuliah, lalu jalankan SELECT ini sebelum dan sesudah UPDATE.
SELECT kode, nama, sks
FROM matkul
WHERE kode = 'IF25-21099';

UPDATE matkul
SET sks = 3
WHERE kode = 'IF25-21099';

SELECT kode, nama, sks
FROM matkul
WHERE kode = 'IF25-21099';

-- 3. Tampilkan KRS lengkap semester 3 dengan JOIN tiga tabel.
SELECT
  m.nim,
  m.nama AS mahasiswa,
  mk.kode,
  mk.nama AS mata_kuliah,
  mk.sks,
  k.semester
FROM krs AS k
JOIN mahasiswa AS m ON m.id = k.mahasiswa_id
JOIN matkul AS mk ON mk.id = k.matkul_id
WHERE k.semester = 3
ORDER BY m.nama, mk.nama;

-- 4. Tampilkan mahasiswa dengan total SKS di atas 6.
SELECT
  m.nim,
  m.nama AS mahasiswa,
  SUM(mk.sks) AS total_sks
FROM krs AS k
JOIN mahasiswa AS m ON m.id = k.mahasiswa_id
JOIN matkul AS mk ON mk.id = k.matkul_id
WHERE k.semester = 3
GROUP BY m.id, m.nama
HAVING SUM(mk.sks) > 6
ORDER BY total_sks DESC;
