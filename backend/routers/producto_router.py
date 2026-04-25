from fastapi import APIRouter, HTTPException, Depends
from sqlmodel import Session
from database import engine
from models.schemas import ProductoCreate, ProductoUpdate
import services.producto_service as producto_service

router = APIRouter(prefix="/productos", tags=["Productos"])


def get_session():
    with Session(engine) as session:
        yield session


@router.get("/")
def get_productos(session: Session = Depends(get_session)):
    return producto_service.get_all(session)


@router.get("/{id}")
def get_producto(id: int, session: Session = Depends(get_session)):
    result = producto_service.get_by_id(session, id)
    if not result:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return result


@router.post("/")
def create_producto(data: ProductoCreate, session: Session = Depends(get_session)):
    return producto_service.create(session, data)


@router.put("/{id}")
def update_producto(id: int, data: ProductoUpdate, session: Session = Depends(get_session)):
    result = producto_service.update(session, id, data)
    if not result:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return result


@router.delete("/{id}")
def delete_producto(id: int, session: Session = Depends(get_session)):
    result = producto_service.delete(session, id)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["message"])
    return result