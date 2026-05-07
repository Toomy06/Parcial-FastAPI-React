from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session
from database import engine
from models.schemas.ingrediente_schema import IngredienteCreate
from services.ingrediente_service import ingrediente_service

router = APIRouter(prefix="/ingredientes", tags=["Ingredientes"])


def get_session():
    with Session(engine) as session:
        yield session


@router.get("/")
def get_ingredientes(session: Session = Depends(get_session)):
    return ingrediente_service.get_all(session)


@router.get("/{id}")
def get_ingrediente(id: int, session: Session = Depends(get_session)):
    result = ingrediente_service.get_by_id(session, id)
    if not result:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
    return result


@router.post("/")
def create_ingrediente(data: IngredienteCreate, session: Session = Depends(get_session)):
    return ingrediente_service.create(session, data.nombre)


@router.put("/{id}")
def update_ingrediente(id: int, data: IngredienteCreate, session: Session = Depends(get_session)):
    result = ingrediente_service.update(session, id, data.nombre)
    if not result:
        raise HTTPException(status_code=404, detail="Ingrediente no encontrado")
    return result


@router.delete("/{id}")
def delete_ingrediente(id: int, session: Session = Depends(get_session)):
    result = ingrediente_service.delete(session, id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["message"])
    return result