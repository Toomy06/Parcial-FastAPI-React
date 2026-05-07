from pydantic import BaseModel
from typing import List, Optional


class ProductoCreate(BaseModel):
    nombre: str
    precio: float
    categoria_id: Optional[int] = None
    ingredientes_ids: List[int] = []


class ProductoUpdate(BaseModel):
    nombre: str
    precio: float
    categoria_id: Optional[int] = None
    ingredientes_ids: List[int] = []


class IngredienteSimple(BaseModel):
    id: int
    nombre: str

    class Config:
        from_attributes = True


class ProductoResponse(BaseModel):
    id: int
    nombre: str
    precio: float
    categoria_id: Optional[int] = None
    ingredientes: List[IngredienteSimple] = []

    class Config:
        from_attributes = True