from sqlmodel import SQLModel, Field


class Categoria(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    nombre: str


class Producto(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    nombre: str
    precio: float = Field(default=0.0)
    categoria_id: int = Field(default=None, foreign_key="categoria.id")


class Material(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    nombre: str


class ProductoMaterialLink(SQLModel, table=True):
    __tablename__ = "producto_material_link"

    producto_id: int = Field(foreign_key="producto.id", primary_key=True, ondelete="CASCADE")
    material_id: int = Field(foreign_key="material.id", primary_key=True, ondelete="CASCADE")