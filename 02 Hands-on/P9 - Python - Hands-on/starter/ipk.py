from olah import huruf_dari, ipk

# A dan B diambil dari NIM 124140044.
A = 4
B = 4

print(f"Nilai {70 + A}: {huruf_dari(70 + A)}")
print(f"Nilai {59 + B}: {huruf_dari(59 + B)}")

kelipatan_tiga = list(range(3, 10 + A + 1, 3))
print("Bilangan habis dibagi 3:", kelipatan_tiga)
print("Jumlah bilangan:", len(kelipatan_tiga))

khs = [
    {"nama": "Pemweb", "sks": 3, "huruf": "A"},
    {"nama": "PAM", "sks": 3, "huruf": "B"},
    {"nama": "Basis Data", "sks": 3, "huruf": "A"},
    {"nama": "Jaringan Komputer", "sks": 3, "huruf": "B"},
]

print(f"IPK latihan: {ipk(khs):.2f}")
