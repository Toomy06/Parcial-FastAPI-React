from sqlmodel import Session, select
from models.models import Material, ProductoMaterialLink


def get_all(session: Session) -> list:
    return session.exec(select(Material)).all()


def get_by_id(session: Session, id: int) -> Material | None:
    return session.get(Material, id)


def create(session: Session, nombre: str) -> Material:
    material = Material(nombre=nombre)
    session.add(material)
    session.commit()
    session.refresh(material)
    return material


def update(session: Session, id: int, nombre: str) -> Material | None:
    material = session.get(Material, id)
    if not material:
        return None
    material.nombre = nombre
    session.add(material)
    session.commit()
    session.refresh(material)
    return material


def delete(session: Session, id: int) -> dict:
    material = session.get(Material, id)
    if not material:
        return {"success": False, "message": "Material no encontrado", "id": id}

    links = session.exec(
        select(ProductoMaterialLink).where(ProductoMaterialLink.material_id == id)
    ).all()
    for link in links:
        session.delete(link)

    session.delete(material)
    session.commit()
    return {"success": True, "message": f"Material '{material.nombre}' eliminado correctamente", "id": id}