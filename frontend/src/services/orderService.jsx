const COMANDAS_URL =
  import.meta.env.VITE_COMANDAS_URL || 'http://localhost:3004';

export const getOrders = async () => {
  try {
    const res = await fetch(`${COMANDAS_URL}/comandas`);
    if (!res.ok) {
      throw new Error(`Error al obtener las comandas (${res.status})`);
    }
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error en orderService.getOrders:', error);
    return [];
  }
};

export const createOrder = async (orderData) => {
  try {
    const res = await fetch(`${COMANDAS_URL}/comandas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!res.ok) {
      throw new Error(`Error al crear la comanda (${res.status})`);
    }
    return await res.json();
  } catch (error) {
    console.error('Error en orderService.createOrder:', error);
    throw error;
  }
};

export const updateOrderStatus = async (orderId, estado) => {
  try {
    const res = await fetch(`${COMANDAS_URL}/comandas/${orderId}/estado`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estado }),
    });
    return res.ok;
  } catch (error) {
    console.error('Error en orderService.updateOrderStatus:', error);
    return false;
  }
};