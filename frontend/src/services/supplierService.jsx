const COMPRAS_URL =
  import.meta.env.VITE_COMPRAS_URL || 'http://localhost:3005';

const normalizePurchase = (order) => {
  const supplierName =
    order?.proveedor?.nombre ||
    order?.proveedor?.razonSocial ||
    order?.supplier?.nombre ||
    (order?.supplierId ? `Proveedor #${order.supplierId}` : 'Sin proveedor');

  const description =
    order?.descripcion ||
    order?.concepto ||
    `Pedido #${order?.id ?? ''}`;

  const rawCost = order?.costo ?? order?.total ?? order?.monto ?? 0;
  const parsedCost = Number(rawCost);
  const cost = Number.isFinite(parsedCost) ? parsedCost : 0;

  return {
    ...order,
    id: order.id,
    supplierId: order.supplierId,
    supplierName,
    description,
    cost,
    estado: (order.estado || 'pendiente').toUpperCase(),
  };
};

export const getSuppliers = async () => {
  try {
    const res = await fetch(`${COMPRAS_URL}/proveedores`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error en supplierService.getSuppliers:', error);
    return [];
  }
};

export const getPurchases = async () => {
  try {
    const res = await fetch(`${COMPRAS_URL}/ordenes-compra`);
    if (!res.ok) throw new Error('Error al cargar compras');
    const data = await res.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizePurchase);
  } catch (error) {
    console.error('Error en supplierService.getPurchases:', error);
    return [];
  }
};

export const createPurchase = async (formData) => {
  try {
    const payload = {
      supplierId: Number(formData?.supplierId ?? formData?.supplier_id),
    };
    const res = await fetch(`${COMPRAS_URL}/ordenes-compra`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch (error) {
    console.error('Error en supplierService.createPurchase:', error);
    return false;
  }
};

export const markPurchaseReceived = async (id) => {
  try {
    const res = await fetch(`${COMPRAS_URL}/ordenes-compra/${id}/recibido`, {
      method: 'PATCH',
    });
    return res.ok;
  } catch (error) {
    console.error('Error en supplierService.markPurchaseReceived:', error);
    return false;
  }
};

export const deletePurchase = async (id) => {
  try {
    const res = await fetch(`${COMPRAS_URL}/ordenes-compra/${id}`, {
      method: 'DELETE',
    });
    return res.ok;
  } catch (error) {
    console.error('Error en supplierService.deletePurchase:', error);
    return false;
  }
};