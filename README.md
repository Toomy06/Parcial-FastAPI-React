# AppMateriales - Parcial Fullstack

Aplicacion fullstack para gestion de productos, categorias y materiales.

---

## Tecnologias

### Backend
- FastAPI
- SQLModel
- PostgreSQL

### Frontend
- React
- Vite
- JavaScript

---

## Estructura

```
parcial-fullstack/
├── backend/
│   ├── main.py              # App FastAPI
│   ├── database.py          # Conexion PostgreSQL
│   ├── models/
│   │   ├── models.py       # Modelos SQLModel
│   │   └── schemas.py      # Schemas Pydantic
│   └── routers/
│       ├── producto_router.py
│       ├── categoria_router.py
│       └── material_router.py
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── pages/
│       ├── components/
│       └── services/api.js
├── requirements.txt
└── GUION_EXPLICATIVO.txt
```

---

## Relaciones de Datos

- **Categoria → Producto**: 1:N (una categoria tiene muchos productos)
- **Producto ↔ Material**: N:M (tabla intermedia producto_material_link)

---

## Endpoints

### Productos
- `GET /productos/` - Listar todos
- `GET /productos/{id}` - Ver uno
- `POST /productos/` - Crear
- `PUT /productos/{id}` - Editar
- `DELETE /productos/{id}` - Eliminar

### Categorias
- `GET /categorias/`
- `POST /categorias/`
- `PUT /categorias/{id}`
- `DELETE /categorias/{id}`

### Materiales
- `GET /materiales/`
- `POST /materiales/`
- `PUT /materiales/{id}`
- `DELETE /materiales/{id}`

---

## Como ejecutar

### 1. Base de datos
Tener PostgreSQL corriendo y crear una base de datos llamada `Parcial_Fullstack`.

### 2. Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## Puertos

- Backend: http://127.0.0.1:8000
- Frontend: http://localhost:5173
- Documentacion API: http://127.0.0.1:8000/docs

---

## Requisitos

- Python 3.9+
- Node.js 18+
- PostgreSQL

---

## Credenciales DB

En `database.py`:
```
postgresql://postgres:Ferreyra06$@localhost:5432/Parcial_Fullstack
```

Cambiar segun tu configuracion.

---

## Archivos extras

- `GUION_EXPLICATIVO.txt` - Explicacion detallada del parcial
