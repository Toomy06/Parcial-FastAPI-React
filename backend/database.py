from sqlmodel import SQLModel, create_engine
from sqlalchemy import text
import logging

logger = logging.getLogger(__name__)

DATABASE_URL = "postgresql://postgres:Ferreyra06$@localhost:5432/Parcial_Fullstack"

engine = create_engine(DATABASE_URL, echo=True)


def cleanup_old_tables():
    """Limpia tablas obsoletas del proyecto original (material)."""
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name = 'producto_material_link'
        """))
        if result.fetchone():
            logger.info("Eliminando tabla obsoleta: producto_material_link")
            conn.execute(text("DROP TABLE IF EXISTS producto_material_link CASCADE"))
            conn.commit()
            logger.info("Tabla producto_material_link eliminada")


def create_db_and_tables():
    SQLModel.metadata.create_all(engine)
    cleanup_old_tables()