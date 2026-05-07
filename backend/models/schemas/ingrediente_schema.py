from pydantic import BaseModel


class IngredienteCreate(BaseModel):
    nombre: str


class IngredienteResponse(BaseModel):
    id: int
    nombre: str

    class Config:
        from_attributes = True