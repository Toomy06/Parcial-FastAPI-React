from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session
from database import engine
from models.schemas.ingrediente_schema import IngredienteCreate
from services.ingrediente_service import ingrediente_service
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/ingredientes", tags=["Ingredientes"])


def get_session():
    with Session(engine) as session:
        yield session


@router.get("/")
def get_ingredientes(session: Session = Depends(get_session)):
    try:
        return ingrediente_service.get_all(session)
    except Exception as e:
        logger.error(f"Error en get_ingredientes: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al obtener ingredientes: {str(e)}")


@router.get("/{id}")
def get_ingrediente(id: int, session: Session = Depends(get_session)):
    try:
        result = ingrediente_service.get_by_id(session, id)
        if not result:
            raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error en get_ingrediente: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al obtener ingrediente: {str(e)}")


@router.post("/")
def create_ingrediente(data: IngredienteCreate, session: Session = Depends(get_session)):
    try:
        return ingrediente_service.create(session, data.nombre)
    except Exception as e:
        logger.error(f"Error en create_ingrediente: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al crear ingrediente: {str(e)}")


@router.put("/{id}")
def update_ingrediente(id: int, data: IngredienteCreate, session: Session = Depends(get_session)):
    try:
        result = ingrediente_service.update(session, id, data.nombre)
        if not result:
            raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error en update_ingrediente: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al actualizar ingrediente: {str(e)}")


@router.delete("/{id}")
def delete_ingrediente(id: int, session: Session = Depends(get_session)):
    try:
        result = ingrediente_service.delete(session, id)
        if not result["success"]:
            raise HTTPException(status_code=400, detail=result["message"])
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error en delete_ingrediente: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error al eliminar ingrediente: {str(e)}")