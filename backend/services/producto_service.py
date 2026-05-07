from sqlmodel import Session, select
from models.producto import Producto
from models.ingrediente import Ingrediente
from models.link import ProductoIngredienteLink
from models.schemas.producto_schema import ProductoCreate, ProductoUpdate
import logging

logger = logging.getLogger(__name__)


class ProductoService:
    def _to_response(self, session: Session, producto: Producto) -> dict:
        try:
            ingredientes = session.exec(
                select(Ingrediente)
                .join(ProductoIngredienteLink)
                .where(ProductoIngredienteLink.producto_id == producto.id)
            ).all()
        except Exception as e:
            logger.error(f"Error al obtener ingredientes: {e}")
            ingredientes = []

        return {
            "id": producto.id,
            "nombre": producto.nombre,
            "precio": producto.precio,
            "categoria_id": producto.categoria_id,
            "ingredientes": [{"id": i.id, "nombre": i.nombre} for i in ingredientes],
        }

    def get_all(self, session: Session) -> list:
        productos = session.exec(select(Producto)).all()
        return [self._to_response(session, p) for p in productos]

    def get_by_id(self, session: Session, id: int) -> dict | None:
        producto = session.get(Producto, id)
        if not producto:
            return None
        return self._to_response(session, producto)

    def create(self, session: Session, data: ProductoCreate) -> dict:
        producto = Producto(
            nombre=data.nombre,
            precio=data.precio,
            categoria_id=data.categoria_id,
        )
        session.add(producto)
        session.commit()
        session.refresh(producto)

        for ing_id in data.ingredientes_ids:
            link = ProductoIngredienteLink(producto_id=producto.id, ingrediente_id=ing_id)
            session.add(link)
        session.commit()

        return self._to_response(session, producto)

    def update(self, session: Session, id: int, data: ProductoUpdate) -> dict | None:
        producto = session.get(Producto, id)
        if not producto:
            return None

        producto.nombre = data.nombre
        producto.precio = data.precio
        producto.categoria_id = data.categoria_id
        session.add(producto)

        links = session.exec(
            select(ProductoIngredienteLink).where(ProductoIngredienteLink.producto_id == id)
        ).all()
        for link in links:
            session.delete(link)

        for ing_id in data.ingredientes_ids:
            link = ProductoIngredienteLink(producto_id=id, ingrediente_id=ing_id)
            session.add(link)

        session.commit()
        return self._to_response(session, producto)

    def delete(self, session: Session, id: int) -> dict:
        try:
            producto = session.get(Producto, id)
            if not producto:
                return {"success": False, "message": "Producto no encontrado", "id": id}

            links = session.exec(
                select(ProductoIngredienteLink).where(ProductoIngredienteLink.producto_id == id)
            ).all()
            
            for link in links:
                session.delete(link)

            session.delete(producto)
            session.commit()
            
            return {"success": True, "message": f"Producto '{producto.nombre}' eliminado correctamente", "id": id}
            
        except Exception as e:
            logger.error(f"Error al eliminar producto {id}: {str(e)}")
            session.rollback()
            return {"success": False, "message": f"Error al eliminar: {str(e)}", "id": id}


producto_service = ProductoService()