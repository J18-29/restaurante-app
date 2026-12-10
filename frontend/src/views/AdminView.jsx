import { useState, useEffect, useMemo } from 'react';
import {
  getAdminStats,
  getProducts,
  createProduct,
  updateProduct,
  toggleProductAvailability,
  deleteProduct,
  getSuppliers,
  getPurchases,
  createPurchase,
  markPurchaseReceived,
  deletePurchase,
  getEvents,
  createEvent,
  updateEvent,
  updateEventEstado,
  deleteEvent,
} from '../services/api';

const INITIAL_PRODUCT_FORM = {
  nombre: '',
  descripcion: '',
  precio: '',
  category_id: '1',
  disponible: true,
};

const INITIAL_PURCHASE_FORM = {
  supplier_id: '',
  descripcion_pedido: '',
  costo: '',
};

const INITIAL_EVENT_FORM = {
  titulo: '',
  descripcion: '',
  tipo: 'otro',
  fecha: '',
  hora: '',
  fechaFin: '',
  horaFin: '',
  ubicacion: '',
  aforoMaximo: '',
  precioEntrada: '0',
  estado: 'programado',
  destacado: false,
};

const buildEventPayload = (eventForm) => {
  const fechaInicio =
    eventForm.fecha && eventForm.hora
      ? new Date(`${eventForm.fecha}T${eventForm.hora}:00`).toISOString()
      : eventForm.fecha
        ? new Date(`${eventForm.fecha}T00:00:00`).toISOString()
        : new Date().toISOString();

  const fechaFin = eventForm.fechaFin
    ? new Date(
        `${eventForm.fechaFin}T${eventForm.horaFin || '23:59'}:00`,
      ).toISOString()
    : null;

  return {
    titulo: eventForm.titulo,
    descripcion: eventForm.descripcion || null,
    tipo: eventForm.tipo || 'otro',
    fechaInicio,
    fechaFin,
    ubicacion: eventForm.ubicacion?.trim() || null,
    aforoMaximo: eventForm.aforoMaximo ? Number(eventForm.aforoMaximo) : null,
    precioEntrada:
      eventForm.precioEntrada !== '' ? Number(eventForm.precioEntrada) : 0,
    estado: eventForm.estado || 'programado',
    publicado: Boolean(eventForm.destacado),
  };
};

export default function AdminView() {
  const [activeTab, setActiveTab] = useState('stats');
  const [errorMsg, setErrorMsg] = useState('');
  const [stats, setStats] = useState({
    total_pedidos: 0,
    mesas_ocupadas: 0,
    ingresos_totales: 0,
    plato_estrella: 'N/A',
  });
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [events, setEvents] = useState([]);

  const [productForm, setProductForm] = useState(INITIAL_PRODUCT_FORM);
  const [editingProductId, setEditingProductId] = useState(null);
  const [purchaseForm, setPurchaseForm] = useState(INITIAL_PURCHASE_FORM);

  const [eventForm, setEventForm] = useState(INITIAL_EVENT_FORM);
  const [editingEventId, setEditingEventId] = useState(null);

  const availableSuppliers = useMemo(() => {
    if (suppliers.length > 0) return suppliers;
    const map = new Map();
    purchases.forEach((pur) => {
      if (pur.supplierId) {
        map.set(pur.supplierId, {
          id: pur.supplierId,
          nombre: pur.supplierName || `Proveedor #${pur.supplierId}`,
          tipo_producto: 'Proveedor',
        });
      }
    });
    return Array.from(map.values());
  }, [suppliers, purchases]);

  const loadData = async () => {
    setErrorMsg('');
    try {
      const [statsData, prodData, supData, purData, eventsData] = await Promise.all([
        getAdminStats(),
        getProducts(),
        getSuppliers(),
        getPurchases(),
        getEvents(false),
      ]);
      if (statsData) setStats(statsData);
      setProducts(Array.isArray(prodData) ? prodData : []);
      setSuppliers(Array.isArray(supData) ? supData : []);
      setPurchases(Array.isArray(purData) ? purData : []);
      setEvents(Array.isArray(eventsData) ? eventsData : []);
    } catch (error) {
      console.error('Error al cargar datos del panel de administración:', error);
      setErrorMsg('No se pudieron cargar algunos datos desde los microservicios.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // --- CRUD PRODUCTOS (ms-productos :3003) ---
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const normalizedPrice = Number(
        String(productForm.precio).replace(',', '.').trim(),
      );
      const categoryNum = Number(productForm.category_id);

      const payload = {
        ...productForm,
        precio: Number.isFinite(normalizedPrice) ? normalizedPrice : 0,
        category_id: categoryNum,
        categoryId: categoryNum,
        disponible: Boolean(productForm.disponible),
      };

      if (editingProductId) {
        await updateProduct(editingProductId, payload);
        setEditingProductId(null);
      } else {
        await createProduct(payload);
      }
      setProductForm(INITIAL_PRODUCT_FORM);
      await loadData();
    } catch (error) {
      console.error('Error al guardar el plato:', error);
      setErrorMsg('Error al guardar el plato.');
    }
  };

  const handleEditProduct = (prod) => {
    setEditingProductId(prod.id);
    setProductForm({
      nombre: prod.nombre,
      descripcion: prod.descripcion || '',
      precio: prod.precio,
      category_id: String(prod.category_id ?? prod.categoryId ?? '1'),
      disponible: prod.disponible === 1 || prod.disponible === true,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleDisponibilidad = async (prod) => {
    setErrorMsg('');
    const nextDisponible = !Boolean(prod.disponible);
    try {
      await toggleProductAvailability(prod.id, nextDisponible);
      setProducts((prev) =>
        prev.map((item) =>
          item.id === prod.id ? { ...item, disponible: nextDisponible } : item,
        ),
      );
      await loadData();
    } catch (error) {
      console.warn('Fallo en PATCH /disponibilidad, intentando PUT de respaldo:', error);
      try {
        await updateProduct(prod.id, {
          nombre: prod.nombre,
          descripcion: prod.descripcion || '',
          precio: Number(prod.precio),
          category_id: Number(prod.category_id ?? prod.categoryId ?? 1),
          disponible: nextDisponible,
        });
        await loadData();
      } catch (fallbackError) {
        console.error('Error al cambiar disponibilidad:', fallbackError);
        setErrorMsg('Error al cambiar la disponibilidad del plato.');
      }
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este plato?')) return;
    setErrorMsg('');
    try {
      await deleteProduct(id);
      await loadData();
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      setErrorMsg('Error al eliminar el plato.');
    }
  };

  // --- ÓRDENES DE COMPRA (ms-compras :3005) ---
  const handlePurchaseSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      await createPurchase({
        supplierId: Number(purchaseForm.supplier_id),
        descripcion: purchaseForm.descripcion_pedido,
        costo: purchaseForm.costo,
      });
      setPurchaseForm(INITIAL_PURCHASE_FORM);
      await loadData();
    } catch (error) {
      console.error('Error al registrar pedido a proveedor:', error);
      setErrorMsg('Error al registrar el pedido de compra.');
    }
  };

  const handleMarkReceived = async (id) => {
    setErrorMsg('');
    try {
      await markPurchaseReceived(id);
      await loadData();
    } catch (error) {
      console.error('Error al actualizar compra:', error);
      setErrorMsg('Error al marcar la compra como recibida.');
    }
  };

  const handleDeletePurchase = async (id) => {
    if (!window.confirm('¿Eliminar este registro de compra?')) return;
    setErrorMsg('');
    try {
      await deletePurchase(id);
      await loadData();
    } catch (error) {
      console.error('Error al eliminar compra:', error);
      setErrorMsg('Error al eliminar la compra.');
    }
  };

  // --- CRUD EVENTOS (ms-eventos :3006) ---
  const handleEventSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const payload = buildEventPayload(eventForm);
      if (editingEventId) {
        await updateEvent(editingEventId, payload);
        setEditingEventId(null);
      } else {
        await createEvent(payload);
      }
      setEventForm(INITIAL_EVENT_FORM);
      await loadData();
    } catch (error) {
      console.error('Error al guardar el evento:', error);
      setErrorMsg('Error al guardar el evento.');
    }
  };

  const handleEditEvent = (ev) => {
    const rawFin = ev?.fechaFin || ev?.fecha_fin || '';
    let fechaFin = '';
    let horaFin = '';
    if (typeof rawFin === 'string' && rawFin.includes('T')) {
      const [dPart, tPart] = rawFin.split('T');
      fechaFin = dPart || '';
      horaFin = tPart ? tPart.slice(0, 5) : '';
    }

    setEditingEventId(ev.id);
    setEventForm({
      titulo: ev.titulo,
      descripcion: ev.descripcion || '',
      tipo: ev.tipo || 'otro',
      fecha: ev.fecha || '',
      hora: ev.hora || '',
      fechaFin,
      horaFin,
      ubicacion: ev.ubicacion || '',
      aforoMaximo: ev.aforoMaximo ?? ev.aforo_maximo ?? '',
      precioEntrada: ev.precioEntrada ?? ev.precio_entrada ?? '0',
      estado: ev.estado || 'programado',
      destacado: Boolean(ev.destacado ?? ev.publicado ?? false),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEditEvent = () => {
    setEditingEventId(null);
    setEventForm(INITIAL_EVENT_FORM);
  };

  const handleChangeEventEstado = async (id, nuevoEstado) => {
    setErrorMsg('');
    try {
      await updateEventEstado(id, nuevoEstado);
      await loadData();
    } catch (error) {
      console.error('Error al cambiar estado del evento:', error);
      setErrorMsg('Error al cambiar el estado del evento.');
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este evento del calendario?')) return;
    setErrorMsg('');
    try {
      await deleteEvent(id);
      await loadData();
    } catch (error) {
      console.error('Error al eliminar el evento:', error);
      setErrorMsg('Error al eliminar el evento.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 font-sans text-slate-100">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-amber-400">Panel de Administración y Control</h1>
        <p className="text-slate-400">Gestión integral de "La Casa de la Abuela" sobre microservicios</p>
      </div>

      {errorMsg && (
        <div className="mb-6 bg-rose-500/15 border border-rose-500/40 text-rose-300 px-4 py-3 rounded-xl text-sm">
          {errorMsg}
        </div>
      )}

      {/* Navegación por pestañas */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 mb-8 pb-3">
        <button
          onClick={() => setActiveTab('stats')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'stats'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Métricas y Negocio
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'products'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Gestión de Carta
        </button>
        <button
          onClick={() => setActiveTab('purchases')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'purchases'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Proveedores y Compras
        </button>
        <button
          onClick={() => setActiveTab('events')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'events'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Calendario de Eventos
        </button>
      </div>

      {/* CONTENIDO: MÉTRICAS */}
      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-900 border border-amber-500/30 p-6 rounded-2xl shadow-lg">
            <p className="text-sm font-medium text-amber-400">Ingresos Totales (Caja)</p>
            <p className="text-3xl font-bold text-white mt-2">
              {Number(stats.ingresos_totales || 0).toFixed(2)} €
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
            <p className="text-sm font-medium text-slate-400">Total Comandas Registradas</p>
            <p className="text-3xl font-bold text-white mt-2">{stats.total_pedidos || 0}</p>
          </div>
          <div className="bg-slate-900 border border-emerald-500/30 p-6 rounded-2xl shadow-lg">
            <p className="text-sm font-medium text-emerald-400">Mesas Ocupadas Actuales</p>
            <p className="text-3xl font-bold text-white mt-2">{stats.mesas_ocupadas || 0}</p>
          </div>
          <div className="bg-slate-900 border border-orange-500/30 p-6 rounded-2xl shadow-lg">
            <p className="text-sm font-medium text-orange-400">Plato Estrella (Más Vendido)</p>
            <p className="text-xl font-bold text-white mt-2 truncate">
              {stats.plato_estrella || 'Sin datos'}
            </p>
          </div>
        </div>
      )}

      {/* CONTENIDO: GESTIÓN DE CARTA */}
      {activeTab === 'products' && (
        <div>
          <form onSubmit={handleProductSubmit} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-8">
            <h2 className="text-xl font-bold text-amber-400 mb-4">
              {editingProductId ? 'Editar Plato de la Carta' : 'Añadir Nuevo Plato'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Nombre del plato"
                value={productForm.nombre}
                onChange={(e) => setProductForm({ ...productForm, nombre: e.target.value })}
                required
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Precio (€)"
                value={productForm.precio}
                onChange={(e) => setProductForm({ ...productForm, precio: e.target.value })}
                required
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
              <select
                value={productForm.category_id}
                onChange={(e) => setProductForm({ ...productForm, category_id: e.target.value })}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="1">1. Entrantes y Tapas</option>
                <option value="2">2. Platos de Cuchara y Principales</option>
                <option value="3">3. Postres de Antaño</option>
                <option value="4">4. Bodega y Bebidas</option>
              </select>
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-4 py-2.5 transition"
              >
                {editingProductId ? 'Guardar Cambios' : 'Añadir Plato'}
              </button>
            </div>
            <input
              type="text"
              placeholder="Descripción detallada de ingredientes..."
              value={productForm.descripcion}
              onChange={(e) => setProductForm({ ...productForm, descripcion: e.target.value })}
              className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full mt-3 focus:ring-2 focus:ring-amber-500 outline-none"
            />
            <label className="mt-3 inline-flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={Boolean(productForm.disponible)}
                onChange={(e) => setProductForm({ ...productForm, disponible: e.target.checked })}
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
              <span>Disponible en carta</span>
            </label>
          </form>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">Plato</th>
                  <th className="p-4">Categoría</th>
                  <th className="p-4">Precio</th>
                  <th className="p-4">Estado Stock</th>
                  <th className="p-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.map((prod) => {
                  const isDisponible = Boolean(prod.disponible);
                  return (
                    <tr key={prod.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-4 font-semibold text-white">
                        {prod.nombre}
                        <p className="text-xs font-normal text-slate-400">{prod.descripcion}</p>
                      </td>
                      <td className="p-4 text-sm text-slate-300">{prod.categoria}</td>
                      <td className="p-4 font-bold text-amber-400">{Number(prod.precio).toFixed(2)} €</td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => handleToggleDisponibilidad(prod)}
                          className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                            isDisponible
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          }`}
                        >
                          {isDisponible ? 'Disponible' : 'Agotado'}
                        </button>
                      </td>
                      <td className="p-4 text-right space-x-3">
                        <button
                          type="button"
                          onClick={() => handleEditProduct(prod)}
                          className="text-amber-400 hover:underline font-semibold text-sm"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="text-rose-400 hover:underline font-semibold text-sm"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENIDO: PROVEEDORES Y COMPRAS */}
      {activeTab === 'purchases' && (
        <div>
          <form onSubmit={handlePurchaseSubmit} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-8">
            <h2 className="text-xl font-bold text-amber-400 mb-4">Registrar Pedido a Proveedor</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={purchaseForm.supplier_id}
                onChange={(e) => setPurchaseForm({ ...purchaseForm, supplier_id: e.target.value })}
                required
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="">Seleccionar Proveedor...</option>
                {availableSuppliers.map((sup) => (
                  <option key={sup.id} value={sup.id}>
                    {sup.nombre} {sup.tipo_producto ? `(${sup.tipo_producto})` : ''}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Descripción del pedido (ej. 5 cajas vino)"
                value={purchaseForm.descripcion_pedido}
                onChange={(e) => setPurchaseForm({ ...purchaseForm, descripcion_pedido: e.target.value })}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 outline-none md:col-span-2"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Costo (€)"
                value={purchaseForm.costo}
                onChange={(e) => setPurchaseForm({ ...purchaseForm, costo: e.target.value })}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>
            <button
              type="submit"
              className="mt-4 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-6 py-2.5 transition"
            >
              Registrar Pedido de Compra
            </button>
          </form>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">Proveedor</th>
                  <th className="p-4">Descripción del Pedido</th>
                  <th className="p-4">Costo</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {purchases.map((pur) => {
                  const estadoUpper = (pur.estado || 'PENDIENTE').toUpperCase();
                  const costValue = Number(pur.cost ?? pur.costo ?? 0);
                  const safeCost = Number.isFinite(costValue) ? costValue : 0;

                  return (
                    <tr key={pur.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-4 font-semibold text-white">
                        {pur.supplierName || pur.proveedor_nombre || `Proveedor #${pur.supplierId}`}
                      </td>
                      <td className="p-4 text-slate-300">
                        {pur.description || pur.descripcion_pedido || `Orden #${pur.id}`}
                      </td>
                      <td className="p-4 font-bold text-amber-400">{safeCost.toFixed(2)} €</td>
                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            estadoUpper === 'RECIBIDA' || estadoUpper === 'RECIBIDO'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-amber-500/20 text-amber-400'
                          }`}
                        >
                          {estadoUpper}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-3">
                        {estadoUpper === 'PENDIENTE' && (
                          <button
                            onClick={() => handleMarkReceived(pur.id)}
                            className="text-emerald-400 hover:underline font-semibold text-sm"
                          >
                            Recibir
                          </button>
                        )}
                        <button
                          onClick={() => handleDeletePurchase(pur.id)}
                          className="text-rose-400 hover:underline font-semibold text-sm"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENIDO: CALENDARIO DE EVENTOS */}
      {activeTab === 'events' && (
        <div>
          <form onSubmit={handleEventSubmit} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-8">
            <h2 className="text-xl font-bold text-amber-400 mb-4">
              {editingEventId ? 'Editar Evento del Calendario' : 'Programar Nuevo Evento'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs text-slate-400 mb-1">Título del evento</label>
                <input
                  type="text"
                  placeholder="Ej. Noche de Flamenco"
                  value={eventForm.titulo}
                  onChange={(e) => setEventForm({ ...eventForm, titulo: e.target.value })}
                  required
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Fecha inicio</label>
                <input
                  type="date"
                  value={eventForm.fecha}
                  onChange={(e) => setEventForm({ ...eventForm, fecha: e.target.value })}
                  required
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Hora inicio</label>
                <input
                  type="time"
                  value={eventForm.hora}
                  onChange={(e) => setEventForm({ ...eventForm, hora: e.target.value })}
                  required
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Tipo de evento</label>
                <select
                  value={eventForm.tipo}
                  onChange={(e) => setEventForm({ ...eventForm, tipo: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                >
                  <option value="otro">Otro</option>
                  <option value="presentacion_plato">Presentación de plato</option>
                  <option value="concierto">Concierto</option>
                  <option value="cata">Cata</option>
                  <option value="tematico">Temático</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Estado del evento</label>
                <select
                  value={eventForm.estado}
                  onChange={(e) => setEventForm({ ...eventForm, estado: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                >
                  <option value="programado">Programado</option>
                  <option value="en_curso">En curso</option>
                  <option value="finalizado">Finalizado</option>
                  <option value="cancelado">Cancelado</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Ubicación</label>
                <input
                  type="text"
                  placeholder="Ej. Salón principal, Terraza..."
                  value={eventForm.ubicacion}
                  onChange={(e) => setEventForm({ ...eventForm, ubicacion: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Aforo máximo</label>
                <input
                  type="number"
                  min="1"
                  placeholder="Ej. 40"
                  value={eventForm.aforoMaximo}
                  onChange={(e) => setEventForm({ ...eventForm, aforoMaximo: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Precio entrada (€)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={eventForm.precioEntrada}
                  onChange={(e) => setEventForm({ ...eventForm, precioEntrada: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Fecha fin (opcional)</label>
                <input
                  type="date"
                  value={eventForm.fechaFin}
                  onChange={(e) => setEventForm({ ...eventForm, fechaFin: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Hora fin (opcional)</label>
                <input
                  type="time"
                  value={eventForm.horaFin}
                  onChange={(e) => setEventForm({ ...eventForm, horaFin: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
                />
              </div>
            </div>

            <div className="mt-3">
              <label className="block text-xs text-slate-400 mb-1">Descripción</label>
              <textarea
                rows="2"
                placeholder="Descripción del evento, actividades, menú especial..."
                value={eventForm.descripcion}
                onChange={(e) => setEventForm({ ...eventForm, descripcion: e.target.value })}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={Boolean(eventForm.destacado)}
                  onChange={(e) => setEventForm({ ...eventForm, destacado: e.target.checked })}
                  className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                />
                <span>Publicar / destacar en portada</span>
              </label>

              <div className="flex items-center gap-3">
                {editingEventId && (
                  <button
                    type="button"
                    onClick={handleCancelEditEvent}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-lg px-4 py-2.5 transition"
                  >
                    Cancelar edición
                  </button>
                )}
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-6 py-2.5 transition"
                >
                  {editingEventId ? 'Guardar Cambios' : 'Programar Evento'}
                </button>
              </div>
            </div>
          </form>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">Evento</th>
                  <th className="p-4">Fecha y Hora</th>
                  <th className="p-4">Ubicación / Tipo</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {events.map((ev) => (
                  <tr key={ev.id} className="hover:bg-slate-800/50 transition">
                    <td className="p-4 font-semibold text-white">
                      {ev.titulo}
                      {ev.descripcion && (
                        <p className="text-xs font-normal text-slate-400">{ev.descripcion}</p>
                      )}
                    </td>
                    <td className="p-4 text-sm text-slate-300">
                      {ev.fecha} {ev.hora ? `· ${ev.hora}` : ''}
                    </td>
                    <td className="p-4 text-sm text-slate-300">
                      {ev.ubicacion || 'Sin ubicación'} · <span className="text-amber-400">{ev.tipo}</span>
                    </td>
                    <td className="p-4">
                      <select
                        value={ev.estado || 'programado'}
                        onChange={(e) => handleChangeEventEstado(ev.id, e.target.value)}
                        className="bg-slate-800 border border-slate-700 text-white text-xs rounded-lg px-2.5 py-1.5"
                      >
                        <option value="programado">Programado</option>
                        <option value="en_curso">En curso</option>
                        <option value="finalizado">Finalizado</option>
                        <option value="cancelado">Cancelado</option>
                      </select>
                    </td>
                    <td className="p-4 text-right space-x-3">
                      <button
                        type="button"
                        onClick={() => handleEditEvent(ev)}
                        className="text-amber-400 hover:underline font-semibold text-sm"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteEvent(ev.id)}
                        className="text-rose-400 hover:underline font-semibold text-sm"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}