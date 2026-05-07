const API_URL = 'http://localhost:8000';

const getHeaders = () => ({ 'Content-Type': 'application/json' });

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Error' }));
    throw new Error(error.detail || 'Error');
  }
  return res.json();
};

export interface IngredienteSimple {
  id: number;
  nombre: string;
}

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria_id: number | null;
  ingredientes: IngredienteSimple[];
}

export interface ProductoCreate {
  nombre: string;
  precio: number;
  categoria_id: number | null;
  ingredientes_ids: number[];
}

export const productoService = {
  getAll: async (): Promise<Producto[]> => {
    const res = await fetch(`${API_URL}/productos/`);
    return handleResponse(res);
  },

  getById: async (id: number): Promise<Producto> => {
    const res = await fetch(`${API_URL}/productos/${id}`);
    return handleResponse(res);
  },

  create: async (data: ProductoCreate): Promise<Producto> => {
    const res = await fetch(`${API_URL}/productos/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  update: async (id: number, data: ProductoCreate): Promise<Producto> => {
    const res = await fetch(`${API_URL}/productos/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  delete: async (id: number): Promise<{ message: string }> => {
    const res = await fetch(`${API_URL}/productos/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  },
};