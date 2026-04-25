from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session
from database import engine
from models.schemas import MaterialCreate
import services.material_service as material_service

router = APIRouter(prefix="/materiales", tags=["Materiales"])


def get_session():
    with Session(engine) as session:
        yield session


@router.get("/")
def get_materiales(session: Session = Depends(get_session)):
    return material_service.get_all(session)


@router.get("/{id}")
def get_material(id: int, session: Session = Depends(get_session)):
    result = material_service.get_by_id(session, id)
    if not result:
        raise HTTPException(status_code=404, detail="Material no encontrado")
    return result


@router.post("/")
def create_material(data: MaterialCreate, session: Session = Depends(get_session)):
    return material_service.create(session, data.nombre)


@router.put("/{id}")
def update_material(id: int, data: MaterialCreate, session: Session = Depends(get_session)):
    result = material_service.update(session, id, data.nombre)
    if not result:
        raise HTTPException(status_code=404, detail="Material no encontrado")
    return result


@router.delete("/{id}")
def delete_material(id: int, session: Session = Depends(get_session)):
    result = material_service.delete(session, id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["message"])
    return result