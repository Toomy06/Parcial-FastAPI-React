from sqlmodel import SQLModel, Field


class ProductoIngredienteLink(SQLModel, table=True):
    __tablename__ = "producto_ingrediente_link"

    producto_id: int = Field(foreign_key="producto.id", primary_key=True, ondelete="CASCADE")
    ingrediente_id: int = Field(foreign_key="ingrediente.id", primary_key=True, ondelete="CASCADE")