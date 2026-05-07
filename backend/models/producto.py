from sqlmodel import SQLModel, Field
from typing import Optional


class Producto(SQLModel, table=True):
    __tablename__ = "producto"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(index=True)
    precio: float = Field(default=0.0)
    categoria_id: Optional[int] = Field(default=None, foreign_key="categoria.id")