from sqlmodel import Session, select
from models.subcategoria import SubCategoria
from models.schemas.subcategoria_schema import SubCategoriaCreate


class SubCategoriaService:
    def get_all(self, session: Session) -> list:
        return session.exec(select(SubCategoria)).all()

    def get_by_id(self, session: Session, id: int) -> SubCategoria | None:
        return session.get(SubCategoria, id)

    def create(self, session: Session, data: SubCategoriaCreate) -> SubCategoria:
        subcategoria = SubCategoria(
            nombre=data.nombre,
            categoria_id=data.categoria_id,
            parent_id=data.parent_id,
        )
        session.add(subcategoria)
        session.commit()
        session.refresh(subcategoria)
        return subcategoria

    def update(self, session: Session, id: int, data: SubCategoriaCreate) -> SubCategoria | None:
        subcategoria = session.get(SubCategoria, id)
        if not subcategoria:
            return None
        subcategoria.nombre = data.nombre
        subcategoria.categoria_id = data.categoria_id
        subcategoria.parent_id = data.parent_id
        session.add(subcategoria)
        session.commit()
        session.refresh(subcategoria)
        return subcategoria

    def delete(self, session: Session, id: int) -> dict:
        subcategoria = session.get(SubCategoria, id)
        if not subcategoria:
            return {"success": False, "message": "SubCategoria no encontrada", "id": id}

        session.delete(subcategoria)
        session.commit()
        return {"success": True, "message": f"SubCategoria '{subcategoria.nombre}' eliminada correctamente", "id": id}


subcategoria_service = SubCategoriaService()