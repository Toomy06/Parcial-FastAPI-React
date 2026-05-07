from pydantic import BaseModel
from typing import Optional


class SubCategoriaCreate(BaseModel):
    nombre: str
    categoria_id: Optional[int] = None
    parent_id: Optional[int] = None


class SubCategoriaResponse(BaseModel):
    id: int
    nombre: str
    categoria_id: Optional[int] = None
    parent_id: Optional[int] = None

    class Config:
        from_attributes = True