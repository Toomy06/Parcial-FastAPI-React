from pydantic import BaseModel
from typing import List


class ProductoCreate(BaseModel):
    nombre: str
    precio: float
    categoria_id: int
    materiales_ids: List[int] = []


class ProductoUpdate(BaseModel):
    nombre: str
    precio: float
    categoria_id: int
    materiales_ids: List[int] = []


class CategoriaCreate(BaseModel):
    nombre: str


class MaterialCreate(BaseModel):
    nombre: str