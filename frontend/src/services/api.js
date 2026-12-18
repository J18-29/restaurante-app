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

const normalizeTable = (table) => ({
  ...table,
  id: table?.id,
  numero: String(table?.numero ?? ''),
  estado: table?.estado === 'ocupada' ? 'ocupada' : 'libre',
});

const normalizeOrderItem = (item) => ({
  ...item,
  id: item?.id,
  orderId: item?.orderId ?? item?.order_id ?? null,
  productId: Number(item?.productId ?? item?.product_id ?? 0),
  cantidad: Number(item?.cantidad ?? 1),
  observaciones: item?.observaciones ?? null,
});

const normalizeOrder = (order) => {
  const items = Array.isArray(order?.items)
    ? order.items.map(normalizeOrderItem)
    : [];

  return {
    ...order,
    id: order?.id,
    tableId: Number(order?.tableId ?? order?.table_id ?? order?.mesa?.id ?? 0),
    mesa: order?.mesa ? normalizeTable(order.mesa) : null,
    estado: String(order?.estado || 'pendiente').toLowerCase(),
    createdAt: order?.createdAt ?? order?.created_at ?? null,
    items,
  };
};

const normalizeSupplier = (sup) => ({
  ...sup,
  id: sup?.id,
  nombre: sup?.nombre ?? '',
  contacto: sup?.contacto ?? '',
  telefono: sup?.telefono ?? '',
  email: sup?.email ?? '',
  direccion: sup?.direccion ?? '',
  cif: sup?.cif ?? '',
  notas: sup?.notas ?? '',
  activo: sup?.activo !== false,
});

const normalizePurchaseOrder = (order) => {
  const supplierId =
    order?.supplierId ?? order?.supplier_id ?? order?.proveedor?.id ?? null;

  const supplierName =
    order?.proveedor?.nombre ||
    order?.proveedor?.razonSocial ||
    order?.supplier?.nombre ||
    (supplierId ? `Proveedor #${supplierId}` : 'Sin proveedor');

  const description =
    order?.descripcion ??
    order?.concepto ??
    '';

  const rawCost = order?.costo ?? order?.total ?? order?.monto ?? 0;
  const parsedCost = Number(String(rawCost).replace(',', '.').trim());
  const cost = Number.isFinite(parsedCost) ? parsedCost : 0;

  return {
    ...order,
    id: order.id,
    supplierId,
    supplierName,
    description,
    cost,
    estado: String(order?.estado || 'pendiente').toUpperCase(),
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
  if (response.status === 204) return null;
  return await response.json().catch(() => null);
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

// --- MESAS Y COMANDAS (ms-comandas :3004) ---

export const getTables = async () => {
  try {
    const response = await fetch(`${URLS.comandas}/mesas`);
    if (!response.ok) {
      throw new Error(
        await extractErrorMessage(response, 'Error al obtener las mesas'),
      );
    }
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizeTable);
  } catch (error) {
    console.error('Error en getTables:', error);
    return [];
  }
};

export const createTable = async (tableData) => {
  const payload = {
    numero: String(tableData?.numero ?? '').trim(),
    estado: tableData?.estado === 'ocupada' ? 'ocupada' : 'libre',
  };

  const response = await fetch(`${URLS.comandas}/mesas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al crear la mesa'),
    );
  }
  const data = await response.json();
  return normalizeTable(data?.mesa ?? data);
};

export const updateTableEstado = async (id, estado) => {
  const response = await fetch(`${URLS.comandas}/mesas/${id}/estado`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado: estado === 'ocupada' ? 'ocupada' : 'libre' }),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al actualizar el estado de la mesa'),
    );
  }
  const data = await response.json();
  return normalizeTable(data?.mesa ?? data);
};

export const getOrders = async () => {
  try {
    const response = await fetch(`${URLS.comandas}/comandas`);
    if (!response.ok) {
      throw new Error(
        await extractErrorMessage(response, 'Error al obtener las comandas'),
      );
    }
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizeOrder);
  } catch (error) {
    console.error('Error en getOrders:', error);
    return [];
  }
};

export const createOrder = async (orderData) => {
  const payload = {
    tableId: Number(orderData?.tableId ?? orderData?.table_id),
    ...(orderData?.estado ? { estado: String(orderData.estado).toLowerCase() } : {}),
    items: Array.isArray(orderData?.items)
      ? orderData.items.map((item) => ({
          productId: Number(item?.productId ?? item?.product_id),
          cantidad: Number(item?.cantidad ?? 1),
          observaciones: item?.observaciones ?? null,
        }))
      : [],
  };

  const response = await fetch(`${URLS.comandas}/comandas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al crear la comanda'),
    );
  }
  const data = await response.json();
  return normalizeOrder(data?.comanda ?? data);
};

export const updateOrderEstado = async (id, estado) => {
  const response = await fetch(`${URLS.comandas}/comandas/${id}/estado`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado: String(estado).toLowerCase() }),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al actualizar el estado de la comanda'),
    );
  }
  const data = await response.json();
  return normalizeOrder(data?.comanda ?? data);
};

export const getAdminStats = async () => {
  try {
    const [ordersRes, tablesRes, productsRes] = await Promise.allSettled([
      getOrders(),
      getTables(),
      getProducts(),
    ]);

    const orders = ordersRes.status === 'fulfilled' ? ordersRes.value : [];
    const tables = tablesRes.status === 'fulfilled' ? tablesRes.value : [];
    const products = productsRes.status === 'fulfilled' ? productsRes.value : [];

    const priceByProductId = new Map(
      products.map((p) => [Number(p.id), Number(p.precio ?? 0)]),
    );
    const nameByProductId = new Map(
      products.map((p) => [Number(p.id), p.nombre || `Producto #${p.id}`]),
    );

    const countByProductId = new Map();
    let totalIngresos = 0;

    for (const order of orders) {
      const explicitTotal = Number(order?.total ?? order?.importeTotal);
      let orderTotal = 0;

      for (const item of order.items || []) {
        const qty = Number(item.cantidad ?? 1);
        const unitPrice = priceByProductId.get(Number(item.productId)) ?? 0;
        orderTotal += qty * unitPrice;

        if (order.estado !== 'cancelada') {
          countByProductId.set(
            Number(item.productId),
            (countByProductId.get(Number(item.productId)) ?? 0) + qty,
          );
        }
      }

      if (order.estado === 'pagado') {
        totalIngresos += Number.isFinite(explicitTotal) && explicitTotal > 0
          ? explicitTotal
          : orderTotal;
      }
    }

    let platoEstrella = 'Sin datos';
    let maxQty = 0;
    for (const [productId, qty] of countByProductId.entries()) {
      if (qty > maxQty) {
        maxQty = qty;
        platoEstrella = nameByProductId.get(productId) || `Producto #${productId}`;
      }
    }

    const mesasOcupadas = tables.filter((t) => t.estado === 'ocupada').length;

    return {
      total_pedidos: orders.length,
      mesas_ocupadas: mesasOcupadas,
      ingresos_totales: totalIngresos,
      plato_estrella: platoEstrella,
      totalOrders: orders.length,
      totalIngresos,
      orders,
      tables,
    };
  } catch (error) {
    console.error('Error en getAdminStats:', error);
    return {
      total_pedidos: 0,
      mesas_ocupadas: 0,
      ingresos_totales: 0,
      plato_estrella: 'N/A',
      totalOrders: 0,
      totalIngresos: 0,
      orders: [],
      tables: [],
    };
  }
};

// --- PROVEEDORES Y COMPRAS (ms-compras :3005) ---

export const getSuppliers = async () => {
  try {
    const response = await fetch(`${URLS.compras}/proveedores`);
    if (!response.ok) {
      throw new Error(
        await extractErrorMessage(response, 'Error al obtener los proveedores'),
      );
    }
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizeSupplier);
  } catch (error) {
    console.error('Error en getSuppliers:', error);
    return [];
  }
};

export const createSupplier = async (supplierData) => {
  const response = await fetch(`${URLS.compras}/proveedores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(supplierData),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al crear el proveedor'),
    );
  }
  const data = await response.json();
  return normalizeSupplier(data?.proveedor ?? data);
};

export const updateSupplier = async (id, supplierData) => {
  const response = await fetch(`${URLS.compras}/proveedores/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(supplierData),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al actualizar el proveedor'),
    );
  }
  const data = await response.json();
  return normalizeSupplier(data?.proveedor ?? data);
};

export const deleteSupplier = async (id) => {
  const response = await fetch(`${URLS.compras}/proveedores/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al eliminar el proveedor'),
    );
  }
  if (response.status === 204) return null;
  return await response.json().catch(() => null);
};

export const getPurchases = async () => {
  try {
    const response = await fetch(`${URLS.compras}/ordenes-compra`);
    if (!response.ok) {
      throw new Error(
        await extractErrorMessage(response, 'Error al obtener compras'),
      );
    }
    const data = await response.json();
    const list = Array.isArray(data) ? data : [];
    return list.map(normalizePurchaseOrder);
  } catch (error) {
    console.error('Error en getPurchases:', error);
    return [];
  }
};

export const createPurchase = async (purchaseData) => {
  const rawCost =
    purchaseData?.costo ?? purchaseData?.total ?? purchaseData?.monto ?? 0;
  const parsedCost = Number(String(rawCost).replace(',', '.').trim());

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
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al registrar compra'),
    );
  }
  const data = await response.json();
  return normalizePurchaseOrder(data?.orden ?? data);
};

export const updatePurchase = async (id, purchaseData) => {
  const response = await fetch(`${URLS.compras}/ordenes-compra/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(purchaseData),
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al actualizar la orden de compra'),
    );
  }
  const data = await response.json();
  return normalizePurchaseOrder(data?.orden ?? data);
};

export const markPurchaseReceived = async (id) => {
  return updatePurchase(id, { estado: 'recibida' });
};

export const deletePurchase = async (id) => {
  const response = await fetch(`${URLS.compras}/ordenes-compra/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Error al eliminar compra'),
    );
  }
  if (response.status === 204) return null;
  return await response.json().catch(() => null);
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
  if (response.status === 204) return null;
  return await response.json().catch(() => null);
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