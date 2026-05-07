const API_URL = 'http://localhost:8000';

const getHeaders = () => ({ 'Content-Type': 'application/json' });

const handleResponse = async (res: Response) => {
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Error' }));
    throw new Error(error.detail || 'Error');
  }
  return res.json();
};

export interface Ingrediente {
  id: number;
  nombre: string;
}

export const ingredienteService = {
  getAll: async (): Promise<Ingrediente[]> => {
    const res = await fetch(`${API_URL}/ingredientes/`);
    return handleResponse(res);
  },

  getById: async (id: number): Promise<Ingrediente> => {
    const res = await fetch(`${API_URL}/ingredientes/${id}`);
    return handleResponse(res);
  },

  create: async (nombre: string): Promise<Ingrediente> => {
    const res = await fetch(`${API_URL}/ingredientes/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ nombre }),
    });
    return handleResponse(res);
  },

  update: async (id: number, nombre: string): Promise<Ingrediente> => {
    const res = await fetch(`${API_URL}/ingredientes/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ nombre }),
    });
    return handleResponse(res);
  },

  delete: async (id: number): Promise<{ message: string }> => {
    const res = await fetch(`${API_URL}/ingredientes/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  },
};