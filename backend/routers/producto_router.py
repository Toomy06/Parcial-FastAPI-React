from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session
from database import engine
from models.schemas.producto_schema import ProductoCreate, ProductoUpdate
from services.producto_service import producto_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/productos", tags=["Productos"])


def get_session():
    with Session(engine) as session:
        yield session


@router.get("/")
def get_productos(session: Session = Depends(get_session)):
    try:
        return producto_service.get_all(session)
    except Exception as e:
        logger.error(f"Error en get_productos: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al obtener productos: {str(e)}")


@router.get("/{id}")
def get_producto(id: int, session: Session = Depends(get_session)):
    try:
        result = producto_service.get_by_id(session, id)
        if not result:
            raise HTTPException(status_code=404, detail="Producto no encontrado")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error en get_producto: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al obtener producto: {str(e)}")


@router.post("/")
def create_producto(data: ProductoCreate, session: Session = Depends(get_session)):
    try:
        return producto_service.create(session, data)
    except Exception as e:
        logger.error(f"Error en create_producto: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al crear producto: {str(e)}")


@router.put("/{id}")
def update_producto(id: int, data: ProductoUpdate, session: Session = Depends(get_session)):
    try:
        result = producto_service.update(session, id, data)
        if not result:
            raise HTTPException(status_code=404, detail="Producto no encontrado")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error en update_producto: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al actualizar producto: {str(e)}")


@router.delete("/{id}")
def delete_producto(id: int, session: Session = Depends(get_session)):
    try:
        result = producto_service.delete(session, id)
        if not result["success"]:
            raise HTTPException(status_code=400, detail=result["message"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error en delete_producto: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al eliminar producto: {str(e)}")