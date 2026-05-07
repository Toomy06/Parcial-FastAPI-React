from sqlmodel import Session, select
from sqlalchemy import text
from models.ingrediente import Ingrediente
from models.link import ProductoIngredienteLink
import logging

logger = logging.getLogger(__name__)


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
        try:
            ingrediente = session.get(Ingrediente, id)
            if not ingrediente:
                return {"success": False, "message": "Ingrediente no encontrado", "id": id}

            # Eliminar links con SQL directo (más confiable)
            session.execute(
                text("DELETE FROM producto_ingrediente_link WHERE ingrediente_id = :id"),
                {"id": id}
            )

            session.delete(ingrediente)
            session.commit()
            
            return {"success": True, "message": f"Ingrediente '{ingrediente.nombre}' eliminado correctamente", "id": id}
            
        except Exception as e:
            logger.error(f"Error al eliminar ingrediente {id}: {str(e)}")
            session.rollback()
            return {"success": False, "message": f"Error al eliminar: {str(e)}", "id": id}


ingrediente_service = IngredienteService()