const API_URL = 'http://localhost:8000';

const getHeaders = () => ({ 'Content-Type': 'application/json' });

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Error' }));
    throw new Error(error.detail || 'Error');
  }
  return res.json();
};

export interface Categoria {
  id: number;
  nombre: string;
}

export const categoriaService = {
  getAll: async (): Promise<Categoria[]> => {
    const res = await fetch(`${API_URL}/categorias/`);
    return handleResponse(res);
  },

  getById: async (id: number): Promise<Categoria> => {
    const res = await fetch(`${API_URL}/categorias/${id}`);
    return handleResponse(res);
  },

  create: async (nombre: string): Promise<Categoria> => {
    const res = await fetch(`${API_URL}/categorias/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ nombre }),
    });
    return handleResponse(res);
  },

  update: async (id: number, nombre: string): Promise<Categoria> => {
    const res = await fetch(`${API_URL}/categorias/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ nombre }),
    });
    return handleResponse(res);
  },

  delete: async (id: number): Promise<{ message: string }> => {
    const res = await fetch(`${API_URL}/categorias/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  },
};