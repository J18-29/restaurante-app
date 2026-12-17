const isLocalhost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const URLS = {
  gateway: isLocalhost
    ? (import.meta.env.VITE_GATEWAY_URL || 'http://localhost:3010')
    : '/api/gateway',
  productos: isLocalhost
    ? (import.meta.env.VITE_PRODUCTOS_URL || 'http://localhost:3003')
    : '/api/productos',
  comandas: isLocalhost
    ? (import.meta.env.VITE_COMANDAS_URL || 'http://localhost:3004')
    : '/api/comandas',
  compras: isLocalhost
    ? (import.meta.env.VITE_COMPRAS_URL || 'http://localhost:3005')
    : '/api/compras',
  eventos: isLocalhost
    ? (import.meta.env.VITE_EVENTOS_URL || 'http://localhost:3006')
    : '/api/eventos',
  contracts: isLocalhost
    ? (import.meta.env.VITE_CONTRACTS_URL || 'http://localhost:3007')
    : '/api/contracts',
};

const extractErrorMessage = async (response, fallbackMessage) => {
  const payload = await response.json().catch(() => null);
  if (payload?.message) {
    return Array.isArray(payload.message)
      ? payload.message.join(', ')
      : String(payload.message);
  }
  return fallbackMessage;
};

const normalizeProduct = (prod) => {
  const parsedPrice = Number(prod?.precio ?? 0);
  const categoryId = prod?.category_id ?? prod?.category?.id ?? null;
  const categoryName =
    typeof prod?.categoria === 'string' && prod.categoria.trim()
      ? prod.categoria
      : prod?.category?.nombre ?? '';

  return {
    ...prod,
    precio: Number.isFinite(parsedPrice) ? parsedPrice : 0,
    category_id: categoryId,
    categoria: categoryName,
    disponible:
      prod?.disponible === true ||
      prod?.disponible === 1 ||
      prod?.disponible === 'true' ||
      prod?.disponible === '1',
  };
};

const normalizePurchaseOrder = (order) => {
  const supplierName =
    order?.proveedor?.nombre ||
    order?.proveedor?.razonSocial ||
    order?.supplier?.nombre ||
    (order?.supplierId ? `Proveedor #${order.supplierId}` : 'Sin proveedor');

  const description =
    order?.descripcion ||
    order?.concepto ||
    `Orden de compra #${order?.id ?? ''}`;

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

const normalizeEvent = (ev) => {
  const rawFechaInicio = ev?.fechaInicio || ev?.fecha_inicio || ev?.fecha || '';
  let fecha = '';
  let hora = '';

  if (typeof rawFechaInicio === 'string' && rawFechaInicio.includes('T')) {
    const [datePart, timePart] = rawFechaInicio.split('T');
    fecha = datePart || '';
    hora = timePart ? timePart.slice(0, 5) : '';
  } else if (rawFechaInicio) {
    const parsed = new Date(rawFechaInicio);
    if (!Number.isNaN(parsed.getTime())) {
      fecha = parsed.toISOString().slice(0, 10);
      hora = parsed.toISOString().slice(11, 16);
    }
  }

  return {
    ...ev,
    fecha: ev?.fecha || fecha,
    hora: ev?.hora || hora,
    estado: ev?.estado || 'programado',
    publicado: Boolean(ev?.publicado),
    destacado: Boolean(ev?.publicado ?? ev?.destacado),
  };
};

const normalizeClient = (client) => {
  if (!client || typeof client !== 'object') return null;
  return {
    ...client,
    id: client.id ?? client.nif ?? null,
    nif: client.nif ?? client.dni ?? client.id ?? '',
    nombre: client.nombre ?? client.name ?? 'Sin nombre',
    email: client.email ?? '',
    telefono: client.telefono ?? client.phone ?? '',
  };
};

const normalizeEmployee = (emp) => {
  if (!emp || typeof emp !== 'object') return null;
  return {
    ...emp,
    id: emp.id ?? emp.nif ?? null,
    nif: emp.nif ?? emp.dni ?? emp.id ?? '',
    nombre: emp.nombre ?? emp.name ?? 'Sin nombre',
    email: emp.email ?? '',
    rol: emp.rol ?? emp.role ?? 'empleado',
  };
};

// --- PRODUCTOS (ms-productos :3003) ---

export const getProducts = async () => {
  try {
    const response = await fetch(`${URLS.productos}/productos`);
    if (!response.ok) {
      throw new Error(
        await extractErrorMessage(response, 'Error al obtener la carta'),
      );
    }
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizeProduct);
  } catch (error) {
    console.error('Error en la petición getProducts:', error);
    return [];
  }
};

export const createProduct = async (productData) => {
  const response = await fetch(`${URLS.productos}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al crear el plato'),
    );
  }
  const data = await response.json();
  return normalizeProduct(data?.producto ?? data);
};

export const updateProduct = async (id, productData) => {
  const response = await fetch(`${URLS.productos}/productos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al actualizar el plato'),
    );
  }
  const data = await response.json();
  return normalizeProduct(data?.producto ?? data);
};

export const toggleProductAvailability = async (id, disponible) => {
  const response = await fetch(`${URLS.productos}/productos/${id}/disponibilidad`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ disponible: Boolean(disponible) }),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al cambiar disponibilidad'),
    );
  }
  const data = await response.json();
  return normalizeProduct(data?.producto ?? data);
};

export const deleteProduct = async (id) => {
  const response = await fetch(`${URLS.productos}/productos/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al eliminar el plato'),
    );
  }
  return await response.json();
};

// --- CATEGORÍAS (ms-productos :3003) ---

const normalizeCategory = (cat) => ({
  ...cat,
  id: cat?.id,
  nombre: cat?.nombre ?? '',
  descripcion: cat?.descripcion ?? '',
});

export const getCategories = async () => {
  try {
    const response = await fetch(`${URLS.productos}/categorias`);
    if (!response.ok) {
      throw new Error(
        await extractErrorMessage(response, 'Error al obtener las categorías'),
      );
    }
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizeCategory);
  } catch (error) {
    console.error('Error en la petición getCategories:', error);
    return [];
  }
};

export const getCategoryById = async (id) => {
  const response = await fetch(`${URLS.productos}/categorias/${id}`);
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al obtener la categoría'),
    );
  }
  const data = await response.json();
  return normalizeCategory(data);
};

export const createCategory = async (categoryData) => {
  const nombre = String(categoryData?.nombre ?? '').trim();
  const descripcionRaw = String(categoryData?.descripcion ?? '').trim();

  const payload = {
    nombre,
    ...(descripcionRaw ? { descripcion: descripcionRaw } : {}),
  };

  const response = await fetch(`${URLS.productos}/categorias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al crear la categoría'),
    );
  }

  const data = await response.json();
  return normalizeCategory(data?.categoria ?? data);
};

export const updateCategory = async (id, categoryData) => {
  const payload = {};

  if (typeof categoryData?.nombre === 'string') {
    payload.nombre = categoryData.nombre.trim();
  }

  if (categoryData?.descripcion !== undefined) {
    const descripcionRaw = String(categoryData.descripcion ?? '').trim();
    payload.descripcion = descripcionRaw || null;
  }

  const response = await fetch(`${URLS.productos}/categorias/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al actualizar la categoría'),
    );
  }

  const data = await response.json();
  return normalizeCategory(data?.categoria ?? data);
};

// --- COMANDAS Y MÉTRICAS (ms-comandas :3004) ---

export const getAdminStats = async () => {
  try {
    const response = await fetch(`${URLS.comandas}/comandas`);
    if (!response.ok) throw new Error('Error al obtener métricas');
    const orders = await response.json();
    const list = Array.isArray(orders) ? orders : [];
    const totalIngresos = list.reduce(
      (acc, order) => acc + Number(order.total ?? order.importeTotal ?? 0),
      0,
    );
    return {
      totalOrders: list.length,
      totalIngresos,
      orders: list,
    };
  } catch (error) {
    console.error('Error en getAdminStats:', error);
    return { totalOrders: 0, totalIngresos: 0, orders: [] };
  }
};

// --- PROVEEDORES Y COMPRAS (ms-compras :3005) ---

export const getSuppliers = async () => {
  try {
    const response = await fetch(`${URLS.compras}/proveedores`);
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error en getSuppliers:', error);
    return [];
  }
};

export const getPurchases = async () => {
  try {
    const response = await fetch(`${URLS.compras}/ordenes-compra`);
    if (!response.ok) throw new Error('Error al obtener compras');
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizePurchaseOrder);
  } catch (error) {
    console.error('Error en getPurchases:', error);
    return [];
  }
};

export const createPurchase = async (purchaseData) => {
  const rawCost = purchaseData?.costo ?? purchaseData?.total ?? purchaseData?.monto ?? 0;
  const parsedCost = Number(rawCost);

  const payload = {
    supplierId: Number(purchaseData?.supplierId ?? purchaseData?.supplier_id),
    descripcion: String(
      purchaseData?.descripcion ?? purchaseData?.concepto ?? '',
    ).trim(),
    costo: Number.isFinite(parsedCost) ? parsedCost : 0,
  };

  const response = await fetch(`${URLS.compras}/ordenes-compra`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Error al registrar compra');
  return await response.json();
};

export const markPurchaseReceived = async (id) => {
  const response = await fetch(`${URLS.compras}/ordenes-compra/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado: 'RECIBIDA' }),
  });
  if (!response.ok) throw new Error('Error al marcar como recibido');
  return await response.json();
};

export const deletePurchase = async (id) => {
  const response = await fetch(`${URLS.compras}/ordenes-compra/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Error al eliminar compra');
  return await response.json();
};

// --- EVENTOS (ms-eventos :3006) ---

export const getEvents = async (soloProximos = false) => {
  try {
    const url = soloProximos
      ? `${URLS.eventos}/eventos?publicado=true`
      : `${URLS.eventos}/eventos`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Error al obtener los eventos');
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizeEvent);
  } catch (error) {
    console.error('Error en la petición getEvents:', error);
    return [];
  }
};

export const createEvent = async (eventData) => {
  const response = await fetch(`${URLS.eventos}/eventos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData),
  });
  if (!response.ok) throw new Error('Error al crear el evento');
  const data = await response.json();
  return normalizeEvent(data?.evento ?? data);
};

export const updateEvent = async (id, eventData) => {
  const response = await fetch(`${URLS.eventos}/eventos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData),
  });
  if (!response.ok) throw new Error('Error al actualizar el evento');
  const data = await response.json();
  return normalizeEvent(data?.evento ?? data);
};

export const updateEventEstado = async (id, estado) => {
  const response = await fetch(`${URLS.eventos}/eventos/${id}/estado`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado }),
  });
  if (!response.ok) throw new Error('Error al actualizar el estado del evento');
  const data = await response.json();
  return normalizeEvent(data?.evento ?? data);
};

export const deleteEvent = async (id) => {
  const response = await fetch(`${URLS.eventos}/eventos/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Error al eliminar el evento');
  return await response.json();
};

// --- CLIENTES Y EMPLEADOS VÍA API GATEWAY (ms-gateway :3010) ---

export const getClients = async () => {
  try {
    const response = await fetch(`${URLS.gateway}/clientes`);
    if (!response.ok) throw new Error('Error al obtener clientes');
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizeClient).filter(Boolean);
  } catch (error) {
    console.error('Error al cargar clientes desde gateway:', error);
    return [];
  }
};

export const getClientByNif = async (nif) => {
  const cleanNif = String(nif ?? '').trim();
  if (!cleanNif) return null;
  const response = await fetch(`${URLS.gateway}/clientes/${encodeURIComponent(cleanNif)}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Error al consultar el cliente');
  const data = await response.json();
  return normalizeClient(data);
};

export const getEmployees = async () => {
  try {
    const response = await fetch(`${URLS.gateway}/empleados`);
    if (!response.ok) throw new Error('Error al obtener empleados');
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizeEmployee).filter(Boolean);
  } catch (error) {
    console.error('Error al cargar empleados desde gateway:', error);
    return [];
  }
};

export const getEmployeeByNif = async (nif) => {
  const cleanNif = String(nif ?? '').trim();
  if (!cleanNif) return null;
  const response = await fetch(`${URLS.gateway}/empleados/${encodeURIComponent(cleanNif)}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Error al consultar el empleado');
  const data = await response.json();
  return normalizeEmployee(data);
};

// --- CONTRATOS Y ESTADO DE MICROSERVICIOS (ms-contracts :3007) ---

export const getContracts = async () => {
  const response = await fetch(`${URLS.contracts}/contracts`);
  if (!response.ok) throw new Error('Error al obtener contratos');
  return await response.json();
};

export const createContract = async (contractData) => {
  const response = await fetch(`${URLS.contracts}/contracts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contractData),
  });
  if (!response.ok) throw new Error('Error al crear el contrato');
  return await response.json();
};

export const getMicroservicesStatus = async () => {
  const response = await fetch(`${URLS.contracts}/contracts/servicios/estado`);
  if (!response.ok) throw new Error('Error al comprobar el estado de los microservicios');
  return await response.json();
};