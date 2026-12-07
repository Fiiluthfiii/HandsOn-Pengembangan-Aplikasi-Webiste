from typing import Annotated

from fastapi import APIRouter, Depends, Header, HTTPException, Query, Response, status
from pydantic import BaseModel, Field

from store import DATA


router = APIRouter(prefix="/matkul", tags=["Mata kuliah"])


class MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF[0-9]{2}-[0-9]{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)


class MatkulOut(MatkulIn):
    pass


def wajib_kunci(x_kunci: Annotated[str | None, Header()] = None) -> None:
    if x_kunci != "rahasia-124140044":
        raise HTTPException(status_code=401, detail="X-Kunci tidak valid")


@router.get("", response_model=list[MatkulOut])
def daftar_matkul(
    sks: int | None = Query(default=None, ge=1, le=6),
    batas: int = Query(default=9, ge=1),
):
    hasil = DATA
    if sks is not None:
        hasil = [item for item in hasil if item["sks"] == sks]
    return hasil[:batas]


@router.get("/{kode}", response_model=MatkulOut)
def detail_matkul(kode: str):
    for item in DATA:
        if item["kode"] == kode:
            return item
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")


@router.post("", response_model=MatkulOut, status_code=status.HTTP_201_CREATED, dependencies=[Depends(wajib_kunci)])
def tambah_matkul(matkul: MatkulIn):
    if any(item["kode"] == matkul.kode for item in DATA):
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah digunakan")
    item = matkul.model_dump()
    DATA.append(item)
    return item


@router.put("/{kode}", response_model=MatkulOut, dependencies=[Depends(wajib_kunci)])
def ubah_matkul(kode: str, matkul: MatkulIn):
    for index, item in enumerate(DATA):
        if item["kode"] == kode:
            if matkul.kode != kode and any(row["kode"] == matkul.kode for row in DATA):
                raise HTTPException(status_code=409, detail="Kode mata kuliah sudah digunakan")
            DATA[index] = matkul.model_dump()
            return DATA[index]
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")


@router.delete("/{kode}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(wajib_kunci)])
def hapus_matkul(kode: str) -> Response:
    for index, item in enumerate(DATA):
        if item["kode"] == kode:
            DATA.pop(index)
            return Response(status_code=status.HTTP_204_NO_CONTENT)
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")
