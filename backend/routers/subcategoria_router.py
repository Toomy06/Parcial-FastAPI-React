from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session
from database import engine
from models.schemas.subcategoria_schema import SubCategoriaCreate
from services.subcategoria_service import subcategoria_service

router = APIRouter(prefix="/subcategorias", tags=["SubCategorias"])


def get_session():
    with Session(engine) as session:
        yield session


@router.get("/")
def get_subcategorias(session: Session = Depends(get_session)):
    return subcategoria_service.get_all(session)


@router.get("/{id}")
def get_subcategoria(id: int, session: Session = Depends(get_session)):
    result = subcategoria_service.get_by_id(session, id)
    if not result:
        raise HTTPException(status_code=404, detail="SubCategoria no encontrada")
    return result


@router.post("/")
def create_subcategoria(data: SubCategoriaCreate, session: Session = Depends(get_session)):
    return subcategoria_service.create(session, data)


@router.put("/{id}")
def update_subcategoria(id: int, data: SubCategoriaCreate, session: Session = Depends(get_session)):
    result = subcategoria_service.update(session, id, data)
    if not result:
        raise HTTPException(status_code=404, detail="SubCategoria no encontrada")
    return result


@router.delete("/{id}")
def delete_subcategoria(id: int, session: Session = Depends(get_session)):
    result = subcategoria_service.delete(session, id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["message"])
    return result