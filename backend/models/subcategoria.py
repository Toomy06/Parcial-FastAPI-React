from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING

if TYPE_CHECKING:
    from models.subcategoria import SubCategoria


class SubCategoria(SQLModel, table=True):
    __tablename__ = "subcategoria"

    id: Optional[int] = Field(default=None, primary_key=True)
    nombre: str = Field(index=True)
    categoria_id: Optional[int] = Field(default=None, foreign_key="categoria.id")
    parent_id: Optional[int] = Field(default=None, foreign_key="subcategoria.id")

    parent: Optional["SubCategoria"] = Relationship(
        sa_relationship_kwargs={"remote_side": "SubCategoria.id", "backref": "children"}
    )