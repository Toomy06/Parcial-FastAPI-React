from sqlmodel import Session, select
from models.models import Producto, Material, ProductoMaterialLink
from models.schemas import ProductoCreate, ProductoUpdate
from sqlalchemy import text


def get_producto_con_materiales(session: Session, producto: Producto) -> dict:
    materiales = session.exec(
        select(Material)
        .join(ProductoMaterialLink)
        .where(ProductoMaterialLink.producto_id == producto.id)
    ).all()
    return {
        "id": producto.id,
        "nombre": producto.nombre,
        "precio": producto.precio,
        "categoria_id": producto.categoria_id,
        "materiales": [{"id": i.id, "nombre": i.nombre} for i in materiales]
    }


def get_all(session: Session) -> list:
    productos = session.exec(select(Producto)).all()
    return [get_producto_con_materiales(session, p) for p in productos]


def get_by_id(session: Session, id: int) -> dict | None:
    producto = session.get(Producto, id)
    if not producto:
        return None
    return get_producto_con_materiales(session, producto)


def create(session: Session, data: ProductoCreate) -> dict:
    producto = Producto(nombre=data.nombre, precio=data.precio, categoria_id=data.categoria_id)
    session.add(producto)
    session.commit()
    session.refresh(producto)

    for mat_id in data.materiales_ids:
        link = ProductoMaterialLink(producto_id=producto.id, material_id=mat_id)
        session.add(link)
    session.commit()

    return get_producto_con_materiales(session, producto)


def update(session: Session, id: int, data: ProductoUpdate) -> dict | None:
    producto = session.get(Producto, id)
    if not producto:
        return None

    producto.nombre = data.nombre
    producto.precio = data.precio
    producto.categoria_id = data.categoria_id
    session.add(producto)

    links = session.exec(
        select(ProductoMaterialLink).where(ProductoMaterialLink.producto_id == id)
    ).all()
    for link in links:
        session.delete(link)

    for mat_id in data.materiales_ids:
        link = ProductoMaterialLink(producto_id=id, material_id=mat_id)
        session.add(link)

    session.commit()
    return get_producto_con_materiales(session, producto)


def delete(session: Session, id: int) -> dict:
    producto = session.get(Producto, id)
    if not producto:
        return {"success": False, "message": "Producto no encontrado", "id": id}

    session.execute(
        text("DELETE FROM producto_material_link WHERE producto_id = :id"),
        {"id": id}
    )
    session.execute(
        text("DELETE FROM producto_ingrediente_link WHERE producto_id = :id"),
        {"id": id}
    )
    session.delete(producto)
    session.commit()
    return {"success": True, "message": f"Producto '{producto.nombre}' eliminado correctamente", "id": id}