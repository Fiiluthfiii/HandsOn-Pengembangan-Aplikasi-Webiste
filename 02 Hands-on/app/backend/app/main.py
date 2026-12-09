from datetime import date

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from .database import get_db
from .models import Item, Kategori

app = FastAPI(title="API Daftar Tontonan Firman")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class KategoriIn(BaseModel):
    nama: str = Field(min_length=2, max_length=30)


class KategoriOut(KategoriIn):
    id: int

    model_config = {"from_attributes": True}


class ItemIn(BaseModel):
    judul: str = Field(min_length=3, max_length=150)
    kategori: str = Field(min_length=2, max_length=30)
    sutradara: str = Field(min_length=2, max_length=150)
    tahunRilis: int = Field(ge=1888, le=2100)
    rating: float = Field(ge=0, le=10)
    tayang: date


class ItemOut(ItemIn):
    id: int


def response_item(item: Item) -> ItemOut:
    return ItemOut(
        id=item.id,
        judul=item.judul,
        kategori=item.kategori.nama,
        sutradara=item.sutradara,
        tahunRilis=item.tahun_rilis,
        rating=item.rating,
        tayang=item.tayang,
    )


@app.get("/")
def beranda():
    return {"pesan": "API Website UTS aktif"}


@app.get("/api/kategori", response_model=list[KategoriOut])
def daftar_kategori(db: Session = Depends(get_db)):
    return db.scalars(select(Kategori).order_by(Kategori.nama)).all()


@app.post("/api/kategori", response_model=KategoriOut, status_code=status.HTTP_201_CREATED)
def tambah_kategori(data: KategoriIn, db: Session = Depends(get_db)):
    if db.scalar(select(Kategori).where(Kategori.nama.ilike(data.nama))) is not None:
        raise HTTPException(status_code=409, detail="Kategori sudah ada")
    kategori = Kategori(nama=data.nama.strip())
    db.add(kategori)
    db.commit()
    db.refresh(kategori)
    return kategori


@app.get("/api/item", response_model=list[ItemOut])
def daftar_item(db: Session = Depends(get_db)):
    items = db.scalars(
        select(Item).options(joinedload(Item.kategori)).order_by(Item.id)
    ).all()
    return [response_item(item) for item in items]


@app.post("/api/item", response_model=ItemOut, status_code=status.HTTP_201_CREATED)
def tambah_item(data: ItemIn, db: Session = Depends(get_db)):
    kategori_nama = data.kategori.strip()
    kategori = db.scalar(select(Kategori).where(Kategori.nama.ilike(kategori_nama)))
    if kategori is None:
        kategori = Kategori(nama=kategori_nama)
        db.add(kategori)
        db.flush()

    item = Item(
        judul=data.judul.strip(),
        kategori_id=kategori.id,
        sutradara=data.sutradara.strip(),
        tahun_rilis=data.tahunRilis,
        rating=data.rating,
        tayang=data.tayang,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    item.kategori = kategori
    return response_item(item)


@app.put("/api/item/{item_id}", response_model=ItemOut)
def ubah_item(item_id: int, data: ItemIn, db: Session = Depends(get_db)):
    item = db.scalar(select(Item).options(joinedload(Item.kategori)).where(Item.id == item_id))
    if item is None:
        raise HTTPException(status_code=404, detail="Item tidak ditemukan")
    kategori = db.scalar(select(Kategori).where(Kategori.nama.ilike(data.kategori.strip())))
    if kategori is None:
        kategori = Kategori(nama=data.kategori.strip())
        db.add(kategori)
        db.flush()
    item.judul = data.judul.strip()
    item.kategori_id = kategori.id
    item.sutradara = data.sutradara.strip()
    item.tahun_rilis = data.tahunRilis
    item.rating = data.rating
    item.tayang = data.tayang
    db.commit()
    db.refresh(item)
    item.kategori = kategori
    return response_item(item)


@app.delete("/api/item/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def hapus_item(item_id: int, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Item tidak ditemukan")
    db.delete(item)
    db.commit()
