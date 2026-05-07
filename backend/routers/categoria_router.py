from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session
from database import engine
from models.schemas.categoria_schema import CategoriaCreate
from services.categoria_service import categoria_service

router = APIRouter(prefix="/categorias", tags=["Categorias"])


def get_session():
    with Session(engine) as session:
        yield session


@router.get("/")
def get_categorias(session: Session = Depends(get_session)):
    return categoria_service.get_all(session)


@router.get("/{id}")
def get_categoria(id: int, session: Session = Depends(get_session)):
    result = categoria_service.get_by_id(session, id)
    if not result:
        raise HTTPException(status_code=404, detail="Categoria no encontrada")
    return result


@router.post("/")
def create_categoria(data: CategoriaCreate, session: Session = Depends(get_session)):
    return categoria_service.create(session, data.nombre)


@router.put("/{id}")
def update_categoria(id: int, data: CategoriaCreate, session: Session = Depends(get_session)):
    result = categoria_service.update(session, id, data.nombre)
    if not result:
        raise HTTPException(status_code=404, detail="Categoria no encontrada")
    return result


@router.delete("/{id}")
def delete_categoria(id: int, session: Session = Depends(get_session)):
    result = categoria_service.delete(session, id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["message"])
    return result