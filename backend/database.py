from sqlmodel import SQLModel, create_engine

DATABASE_URL = "postgresql://postgres:Ferreyra06$@localhost:5432/Parcial_Fullstack"

engine = create_engine(DATABASE_URL, echo=True)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)