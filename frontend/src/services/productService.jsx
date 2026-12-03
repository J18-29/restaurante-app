const PRODUCTOS_URL =
  import.meta.env.VITE_PRODUCTOS_URL || 'http://localhost:3003';

export const getProducts = async () => {
  try {
    const res = await fetch(`${PRODUCTOS_URL}/productos`);
    if (!res.ok) {
      throw new Error(`Error al obtener los productos (${res.status})`);
    }
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error en productService.getProducts:', error);
    return [];
  }
};

export const createProduct = async (productData) => {
  try {
    const res = await fetch(`${PRODUCTOS_URL}/productos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    if (!res.ok) {
      throw new Error(`Error al crear el producto (${res.status})`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error en productService.createProduct:', error);
    throw error;
  }
};

export const updateProduct = async (id, productData) => {
  try {
    const res = await fetch(`${PRODUCTOS_URL}/productos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    if (!res.ok) {
      throw new Error(`Error al actualizar el producto (${res.status})`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error en productService.updateProduct:', error);
    throw error;
  }
};

export const deleteProduct = async (id) => {
  try {
    const res = await fetch(`${PRODUCTOS_URL}/productos/${id}`, {
      method: 'DELETE',
    });
    return res.ok;
  } catch (error) {
    console.error('Error en productService.deleteProduct:', error);
    return false;
  }
};