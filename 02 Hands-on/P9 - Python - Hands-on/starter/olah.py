BOBOT = {"A": 4.0, "B": 3.0, "C": 2.0, "D": 1.0, "E": 0.0}


def huruf_dari(nilai: float) -> str:
    """Mengubah nilai angka menjadi nilai huruf."""
    if nilai >= 80:
        return "A"
    if nilai >= 70:
        return "B"
    if nilai >= 60:
        return "C"
    if nilai >= 50:
        return "D"
    return "E"


def ipk(khs: list[dict]) -> float:
    """Menghitung IPK berbobot berdasarkan SKS dan nilai huruf."""
    total_sks = sum(mata_kuliah["sks"] for mata_kuliah in khs)
    if total_sks == 0:
        return 0.0
    total_mutu = sum(
        mata_kuliah["sks"] * BOBOT[mata_kuliah["huruf"]]
        for mata_kuliah in khs
    )
    return total_mutu / total_sks
