class MataKuliah {
  constructor(nama, sks) {
    this.nama = nama;
    this.sks = sks;
  }

  label() {
    return `${this.nama} (${this.sks} SKS)`;
  }
}

class Praktikum extends MataKuliah {
  constructor(nama, sks, lab) {
    super(nama, sks);
    this.lab = lab;
  }

  label() {
    return `${super.label()} - ${this.lab}`;
  }
}

function totalSks(daftar) {
  return daftar.reduce((total, mataKuliah) => total + mataKuliah.sks, 0);
}

export { MataKuliah, Praktikum, totalSks };
