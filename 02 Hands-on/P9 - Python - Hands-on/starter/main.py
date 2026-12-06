import json
from collections import Counter
from pathlib import Path

from olah import ipk


BASE_DIR = Path(__file__).parent

with (BASE_DIR / "nilai.json").open(encoding="utf-8") as berkas:
    mahasiswa = json.load(berkas)

peringkat = sorted(mahasiswa, key=lambda orang: ipk(orang["khs"]), reverse=True)

print("Peringkat IPK:")
for orang in peringkat:
    print(f"{orang['nama']}: {ipk(orang['khs']):.2f}")

semua_mata_kuliah = {
    mata_kuliah["nama"]
    for orang in mahasiswa
    for mata_kuliah in orang["khs"]
}
jumlah_per_prodi = dict(Counter(orang["prodi"] for orang in mahasiswa))

rekap = {
    "mata_kuliah": sorted(semua_mata_kuliah),
    "jumlah_mahasiswa_per_prodi": jumlah_per_prodi,
}

(BASE_DIR / "rekap.json").write_text(
    json.dumps(rekap, indent=2, ensure_ascii=False),
    encoding="utf-8",
)

print("Mata kuliah yang pernah diambil:", ", ".join(sorted(semua_mata_kuliah)))
print("Jumlah mahasiswa per prodi:", jumlah_per_prodi)
print("Rekap disimpan ke rekap.json")
