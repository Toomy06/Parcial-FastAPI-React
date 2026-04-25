from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from database import create_db_and_tables
from models.models import Categoria, Producto, Material, ProductoMaterialLink
from routers.categoria_router import router as categoria_router
from routers.producto_router import router as producto_router
from routers.material_router import router as material_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    
    return JSONResponse(
        status_code=500,
        content={"detail": str(exc)},
    )


app.include_router(producto_router)
app.include_router(categoria_router)
app.include_router(material_router)


@app.on_event("startup")
def on_startup():
    create_db_and_tables()


@app.get("/")
def root():
    return {"message": "API funcionando"}