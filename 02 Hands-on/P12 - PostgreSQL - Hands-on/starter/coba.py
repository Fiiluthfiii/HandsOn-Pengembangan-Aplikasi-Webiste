from sqlalchemy import select

from app.database import Session, engine
from app.models import Matkul


# Menampilkan mata kuliah 3 SKS dan mengurutkannya berdasarkan nama.
with Session(engine) as db:
    daftar = db.scalars(
        select(Matkul)
        .where(Matkul.sks == 3)
        .order_by(Matkul.nama)
    ).all()

    for matkul in daftar:
        print(f"{matkul.kode} - {matkul.nama} ({matkul.sks} SKS)")


# Soal 3 dan 4 dapat diuji dengan mengganti isi blok di atas menjadi contoh
# transaksi berikut. Jalankan soal 3 satu kali, lalu jalankan lagi.
# Pada proses kedua, kode mata kuliah yang sama ditolak karena UNIQUE.
#
# from sqlalchemy.exc import IntegrityError
#
# with Session(engine) as db:
#     data = Matkul(
#         kode="IF25-99999",
#         nama="Mata Kuliah Percobaan",
#         sks=3,
#     )
#     db.add(data)
#     try:
#         db.commit()  # Hapus baris ini untuk mengerjakan soal 4.
#         print("Data berhasil disimpan.")
#     except IntegrityError:
#         db.rollback()
#         print("Data sudah ada atau tidak valid.")
