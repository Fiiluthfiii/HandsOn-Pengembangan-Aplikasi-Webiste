from abc import ABC, abstractmethod


BOBOT = {"A": 4.0, "B": 3.0, "C": 2.0, "D": 1.0, "E": 0.0}


class NilaiMatkul:
    def __init__(self, matkul: str, sks: int, nilai: float):
        self.matkul = matkul
        self.sks = sks
        self.nilai = nilai

    @property
    def nilai(self) -> float:
        return self._nilai

    @nilai.setter
    def nilai(self, nilai: float) -> None:
        if not 0 <= nilai <= 100:
            raise ValueError("Nilai harus berada di antara 0 dan 100")
        self._nilai = float(nilai)

    @property
    def huruf(self) -> str:
        if self.nilai >= 80:
            return "A"
        if self.nilai >= 70:
            return "B"
        if self.nilai >= 60:
            return "C"
        if self.nilai >= 50:
            return "D"
        return "E"


class Pengguna:
    def __init__(self, nama: str):
        self.nama = nama

    def menu(self) -> str:
        raise NotImplementedError


class Mahasiswa(Pengguna):
    def __init__(self, nim: str, nama: str):
        if not (nim.isdigit() and len(nim) == 9):
            raise ValueError("NIM harus terdiri dari 9 digit")
        super().__init__(nama)
        self.nim = nim
        self.nilai = []

    def tambah_nilai(self, matkul: str, sks: int, huruf: str) -> None:
        huruf = huruf.upper()
        if huruf not in BOBOT:
            raise ValueError("Nilai huruf harus A, B, C, D, atau E")
        nilai_angka = {"A": 90, "B": 75, "C": 65, "D": 55, "E": 40}[huruf]
        self.nilai.append(NilaiMatkul(matkul, sks, nilai_angka))

    def ipk(self) -> float:
        total_sks = sum(item.sks for item in self.nilai)
        if total_sks == 0:
            return 0.0
        total_mutu = sum(item.sks * BOBOT[item.huruf] for item in self.nilai)
        return total_mutu / total_sks

    def menu(self) -> str:
        return f"{self.nama} (mahasiswa): Lihat KRS, isi KRS, lihat nilai"


class Dosen(Pengguna):
    def menu(self) -> str:
        return f"{self.nama} (dosen): Kelola kelas, input nilai, lihat jadwal"


class Penilaian(ABC):
    def __init__(self, bobot: float):
        self.bobot = bobot

    @abstractmethod
    def skor(self) -> float:
        raise NotImplementedError


class Kuis(Penilaian):
    def __init__(self, bobot: float, nilai: float):
        super().__init__(bobot)
        self.nilai = nilai

    def skor(self) -> float:
        return self.nilai


class Tugas(Penilaian):
    def __init__(self, bobot: float, nilai: float):
        super().__init__(bobot)
        self.nilai = nilai

    def skor(self) -> float:
        return self.nilai


class Ujian(Penilaian):
    def __init__(self, bobot: float, nilai: float):
        super().__init__(bobot)
        self.nilai = nilai

    def skor(self) -> float:
        return self.nilai


def nilai_akhir(daftar: list[Penilaian]) -> float:
    return sum(item.bobot * item.skor() for item in daftar) / 100


try:
    from pydantic import BaseModel, Field, ValidationError

    class MahasiswaIn(BaseModel):
        nim: str = Field(min_length=9, max_length=9, pattern=r"^[0-9]{9}$")
        nama: str = Field(min_length=1)
        sks: int = Field(ge=1, le=24)
except ImportError:
    MahasiswaIn = None
    ValidationError = None


if __name__ == "__main__":
    A = 4
    B = 4
    firman = Mahasiswa("124140044", "Firman Luthfiansyah")
    teman = Mahasiswa("124140076", "Alif")

    firman.tambah_nilai("Pemweb", 3, "A")
    firman.tambah_nilai("Basis Data", 3, "B")
    firman.tambah_nilai("PBO", 3, "A")

    teman.tambah_nilai("Pemweb", 3, "B")
    teman.tambah_nilai("Basis Data", 3, "C")
    teman.tambah_nilai("PBO", 3, "A")

    print(f"{firman.nama}: IPK {firman.ipk():.2f}")
    print(f"{teman.nama}: IPK {teman.ipk():.2f}")

    try:
        Mahasiswa("12AB", "Data Salah")
    except ValueError as error:
        print(f"Error NIM: {error}")

    pengguna = [
        firman,
        teman,
        Mahasiswa("124140023", "Alya"),
        Dosen("Dr. Budi"),
        Dosen("Ibu Citra"),
        Dosen("Pak Deni"),
    ]
    print("Menu pengguna:")
    for orang in pengguna:
        print("-", orang.menu())

    penilaian = [Kuis(20, 85), Tugas(10, 90), Ujian(20, 78), Ujian(50, 88)]
    print(f"Nilai akhir: {nilai_akhir(penilaian):.2f}")

    class PenilaianKosong(Penilaian):
        pass

    try:
        PenilaianKosong(20)
    except TypeError as error:
        print(f"Error abstract muncul saat object dibuat: {error}")

    if MahasiswaIn is not None:
        try:
            MahasiswaIn(nim="12AB", nama="", sks=30)
        except ValidationError as error:
            print("ValidationError Pydantic:")
            print(error)
    else:
        print("Pydantic belum terpasang; bagian pengayaan dilewati.")
