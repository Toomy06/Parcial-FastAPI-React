from sqlmodel import Session, select
from models.categoria import Categoria
from models.producto import Producto


class CategoriaService:
    def get_all(self, session: Session) -> list:
        return session.exec(select(Categoria)).all()

    def get_by_id(self, session: Session, id: int) -> Categoria | None:
        return session.get(Categoria, id)

    def create(self, session: Session, nombre: str) -> Categoria:
        categoria = Categoria(nombre=nombre)
        session.add(categoria)
        session.commit()
        session.refresh(categoria)
        return categoria

    def update(self, session: Session, id: int, nombre: str) -> Categoria | None:
        categoria = session.get(Categoria, id)
        if not categoria:
            return None
        categoria.nombre = nombre
        session.add(categoria)
        session.commit()
        session.refresh(categoria)
        return categoria

    def delete(self, session: Session, id: int) -> dict:
        categoria = session.get(Categoria, id)
        if not categoria:
            return {"success": False, "message": "Categoria no encontrada", "id": id}

        productos = session.exec(
            select(Producto).where(Producto.categoria_id == id)
        ).all()
        if productos:
            return {
                "success": False,
                "message": f"No se puede eliminar: la categoria '{categoria.nombre}' tiene {len(productos)} producto(s) asociado(s)",
                "id": id,
            }

        session.delete(categoria)
        session.commit()
        return {"success": True, "message": f"Categoria '{categoria.nombre}' eliminada correctamente", "id": id}


categoria_service = CategoriaService()