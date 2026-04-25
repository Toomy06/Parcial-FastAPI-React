const API_URL = 'http://localhost:8000';

const getHeaders = () => ({ 'Content-Type': 'application/json' });

const handleResponse = async (res) => {
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Error' }));
    throw new Error(error.detail || 'Error');
  }
  return res.json();
};

export const api = {
  getProductos: async () => {
    const res = await fetch(`${API_URL}/productos/`);
    return handleResponse(res);
  },

  createProducto: async (nombre, precio, categoria_id, materiales_ids = []) => {
    const res = await fetch(`${API_URL}/productos/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ nombre, precio, categoria_id, materiales_ids }),
    });
    return handleResponse(res);
  },

  updateProducto: async (id, nombre, precio, categoria_id, materiales_ids = []) => {
    const res = await fetch(`${API_URL}/productos/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ nombre, precio, categoria_id, materiales_ids }),
    });
    return handleResponse(res);
  },

  deleteProducto: async (id) => {
    const res = await fetch(`${API_URL}/productos/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  },

  getCategorias: async () => {
    const res = await fetch(`${API_URL}/categorias/`);
    return handleResponse(res);
  },

  createCategoria: async (nombre) => {
    const res = await fetch(`${API_URL}/categorias/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ nombre }),
    });
    return handleResponse(res);
  },

  updateCategoria: async (id, nombre) => {
    const res = await fetch(`${API_URL}/categorias/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ nombre }),
    });
    return handleResponse(res);
  },

  deleteCategoria: async (id) => {
    const res = await fetch(`${API_URL}/categorias/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  },

  getMateriales: async () => {
    const res = await fetch(`${API_URL}/materiales/`);
    return handleResponse(res);
  },

  createMaterial: async (nombre) => {
    const res = await fetch(`${API_URL}/materiales/`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ nombre }),
    });
    return handleResponse(res);
  },

  updateMaterial: async (id, nombre) => {
    const res = await fetch(`${API_URL}/materiales/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ nombre }),
    });
    return handleResponse(res);
  },

  deleteMaterial: async (id) => {
    const res = await fetch(`${API_URL}/materiales/${id}`, { method: 'DELETE' });
    return handleResponse(res);
  },
};