from sqlmodel import Session, select
from models.ingrediente import Ingrediente
from models.link import ProductoIngredienteLink


class IngredienteService:
    def get_all(self, session: Session) -> list:
        return session.exec(select(Ingrediente)).all()

    def get_by_id(self, session: Session, id: int) -> Ingrediente | None:
        return session.get(Ingrediente, id)

    def create(self, session: Session, nombre: str) -> Ingrediente:
        ingrediente = Ingrediente(nombre=nombre)
        session.add(ingrediente)
        session.commit()
        session.refresh(ingrediente)
        return ingrediente

    def update(self, session: Session, id: int, nombre: str) -> Ingrediente | None:
        ingrediente = session.get(Ingrediente, id)
        if not ingrediente:
            return None
        ingrediente.nombre = nombre
        session.add(ingrediente)
        session.commit()
        session.refresh(ingrediente)
        return ingrediente

    def delete(self, session: Session, id: int) -> dict:
        ingrediente = session.get(Ingrediente, id)
        if not ingrediente:
            return {"success": False, "message": "Ingrediente no encontrado", "id": id}

        links = session.exec(
            select(ProductoIngredienteLink).where(ProductoIngredienteLink.ingrediente_id == id)
        ).all()
        for link in links:
            session.delete(link)

        session.delete(ingrediente)
        session.commit()
        return {"success": True, "message": f"Ingrediente '{ingrediente.nombre}' eliminado correctamente", "id": id}


ingrediente_service = IngredienteService()