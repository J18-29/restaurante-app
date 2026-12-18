import { useState, useEffect, useMemo } from 'react';
import {
  getAdminStats,
  getProducts,
  createProduct,
  updateProduct,
  toggleProductAvailability,
  deleteProduct,
  getSuppliers,
  updateSupplier,
  getPurchases,
  getTables,
  createTable,
  updateTableEstado,
  getOrders,
  updateOrderEstado,
  getEvents,
  createEvent,
  updateEvent,
  updateEventEstado,
  deleteEvent,
  getClients,
  getClientByNif,
  getEmployees,
  getEmployeeByNif,
  getCategories,
} from '../services/api';
import CategoriasManager from '../components/CategoriasManager';

const INITIAL_PRODUCT_FORM = {
  nombre: '',
  descripcion: '',
  precio: '',
  category_id: '1',
  disponible: true,
};

const INITIAL_TABLE_FORM = {
  numero: '',
  estado: 'libre',
};

const ESTADOS_COMANDA = [
  'pendiente',
  'en_preparacion',
  'listo',
  'servido',
  'pagado',
];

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
  const [loadingGateway, setLoadingGateway] = useState(false);

  const [stats, setStats] = useState({
    total_pedidos: 0,
    mesas_ocupadas: 0,
    ingresos_totales: 0,
    plato_estrella: 'N/A',
  });
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [purchasesCount, setPurchasesCount] = useState(0);
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);
  const [events, setEvents] = useState([]);

  // --- MESAS Y COMANDAS (ms-comandas) ---
  const [tableForm, setTableForm] = useState(INITIAL_TABLE_FORM);
  const [orderStatusFilter, setOrderStatusFilter] = useState('todos');

  // --- CLIENTES Y EMPLEADOS (ms-gateway) ---
  const [clients, setClients] = useState([]);
  const [clientFilter, setClientFilter] = useState('');
  const [clientNifQuery, setClientNifQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [clientLookupMsg, setClientLookupMsg] = useState('');

  const [employees, setEmployees] = useState([]);
  const [employeeFilter, setEmployeeFilter] = useState('');
  const [employeeRoleFilter, setEmployeeRoleFilter] = useState('todos');
  const [employeeNifQuery, setEmployeeNifQuery] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeLookupMsg, setEmployeeLookupMsg] = useState('');

  const [productForm, setProductForm] = useState(INITIAL_PRODUCT_FORM);
  const [editingProductId, setEditingProductId] = useState(null);

  const [eventForm, setEventForm] = useState(INITIAL_EVENT_FORM);
  const [editingEventId, setEditingEventId] = useState(null);

  const productNameById = useMemo(
    () =>
      new Map(
        products.map((p) => [Number(p.id), p.nombre || `Producto #${p.id}`]),
      ),
    [products],
  );

  const tableNumeroById = useMemo(
    () =>
      new Map(
        tables.map((t) => [Number(t.id), t.numero || `Mesa #${t.id}`]),
      ),
    [tables],
  );

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'todos') return orders;
    return orders.filter(
      (o) => String(o.estado || 'pendiente').toLowerCase() === orderStatusFilter,
    );
  }, [orders, orderStatusFilter]);

  const filteredClients = useMemo(() => {
    const q = clientFilter.trim().toLowerCase();
    if (!q) return clients;
    return clients.filter((c) =>
      [c.nif, c.id, c.nombre, c.email, c.telefono]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q)),
    );
  }, [clients, clientFilter]);

  const employeeRoles = useMemo(() => {
    const set = new Set(['todos']);
    employees.forEach((e) => {
      if (e.rol) set.add(String(e.rol).toLowerCase());
    });
    return Array.from(set);
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    const q = employeeFilter.trim().toLowerCase();
    return employees.filter((emp) => {
      const matchesRole =
        employeeRoleFilter === 'todos' ||
        String(emp.rol || '').toLowerCase() === employeeRoleFilter;
      if (!matchesRole) return false;
      if (!q) return true;
      return [emp.nif, emp.id, emp.nombre, emp.email, emp.rol]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q));
    });
  }, [employees, employeeFilter, employeeRoleFilter]);

  const resolveCategoryName = (prod) => {
    if (typeof prod?.categoria === 'string' && prod.categoria.trim()) {
      return prod.categoria;
    }
    if (prod?.categoria?.nombre) {
      return prod.categoria.nombre;
    }
    if (prod?.category?.nombre) {
      return prod.category.nombre;
    }
    const catId = Number(prod?.category_id ?? prod?.categoryId);
    if (Number.isFinite(catId)) {
      const match = categories.find((c) => Number(c.id) === catId);
      if (match?.nombre) return match.nombre;
    }
    return '—';
  };

  const loadGatewayData = async () => {
    setLoadingGateway(true);
    try {
      const [clientsRes, employeesRes] = await Promise.allSettled([
        getClients(),
        getEmployees(),
      ]);

      if (clientsRes.status === 'fulfilled') {
        setClients(Array.isArray(clientsRes.value) ? clientsRes.value : []);
      } else {
        console.error('Error al cargar clientes desde gateway:', clientsRes.reason);
      }

      if (employeesRes.status === 'fulfilled') {
        setEmployees(Array.isArray(employeesRes.value) ? employeesRes.value : []);
      } else {
        console.error('Error al cargar empleados desde gateway:', employeesRes.reason);
      }
    } finally {
      setLoadingGateway(false);
    }
  };

  const loadData = async () => {
    setErrorMsg('');
    try {
      const [
        statsData,
        prodData,
        supData,
        purData,
        tablesData,
        ordersData,
        eventsData,
        categoriesRes,
      ] = await Promise.all([
        getAdminStats(),
        getProducts(),
        getSuppliers(),
        getPurchases(),
        getTables(),
        getOrders(),
        getEvents(false),
        typeof getCategories === 'function'
          ? getCategories().catch(() => [])
          : Promise.resolve([]),
      ]);
      if (statsData) setStats(statsData);
      setProducts(Array.isArray(prodData) ? prodData : []);
      setCategories(Array.isArray(categoriesRes) ? categoriesRes : []);
      setSuppliers(Array.isArray(supData) ? supData : []);
      setPurchasesCount(Array.isArray(purData) ? purData.length : 0);
      setTables(Array.isArray(tablesData) ? tablesData : []);
      setOrders(Array.isArray(ordersData) ? ordersData : []);
      setEvents(Array.isArray(eventsData) ? eventsData : []);
      await loadGatewayData();
    } catch (error) {
      console.error('Error al cargar datos del panel de administración:', error);
      setErrorMsg('No se pudieron cargar algunos datos desde los microservicios.');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // --- PROVEEDORES (DISPONIBILIDAD) ---
  const handleToggleSupplierActivo = async (supplier) => {
    setErrorMsg('');
    const nextActivo = supplier.activo === false;
    try {
      await updateSupplier(supplier.id, { activo: nextActivo });
      setSuppliers((prev) =>
        prev.map((s) => (s.id === supplier.id ? { ...s, activo: nextActivo } : s)),
      );
      await loadData();
    } catch (error) {
      console.error('Error al actualizar disponibilidad del proveedor:', error);
      setErrorMsg(
        error?.message || 'Error al actualizar la disponibilidad del proveedor.',
      );
    }
  };

  // --- MESAS Y COMANDAS (ms-comandas :3004) ---
  const handleCreateTable = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    const numero = String(tableForm.numero || '').trim();
    if (!numero) return;
    try {
      await createTable({ numero, estado: tableForm.estado });
      setTableForm(INITIAL_TABLE_FORM);
      await loadData();
    } catch (error) {
      console.error('Error al crear mesa:', error);
      setErrorMsg(error?.message || 'Error al crear la mesa.');
    }
  };

  const handleToggleTableEstado = async (table) => {
    setErrorMsg('');
    const nextEstado = table.estado === 'ocupada' ? 'libre' : 'ocupada';
    try {
      await updateTableEstado(table.id, nextEstado);
      await loadData();
    } catch (error) {
      console.error('Error al cambiar estado de mesa:', error);
      setErrorMsg(error?.message || 'Error al cambiar el estado de la mesa.');
    }
  };

  const handleChangeOrderEstado = async (id, estado) => {
    setErrorMsg('');
    try {
      await updateOrderEstado(id, estado);
      await loadData();
    } catch (error) {
      console.error('Error al cambiar estado de comanda:', error);
      setErrorMsg(error?.message || 'Error al actualizar el estado de la comanda.');
    }
  };

  // --- BÚSQUEDA POR NIF EN GATEWAY ---
  const handleLookupClientByNif = async (e) => {
    e.preventDefault();
    setClientLookupMsg('');
    setSelectedClient(null);
    const nif = clientNifQuery.trim();
    if (!nif) return;

    try {
      const found = await getClientByNif(nif);
      if (found) {
        setSelectedClient(found);
      } else {
        setClientLookupMsg(`No se encontró ningún cliente con NIF/ID "${nif}".`);
      }
    } catch (error) {
      console.error('Error consultando cliente por NIF:', error);
      setClientLookupMsg('Error al consultar el cliente a través del Gateway.');
    }
  };

  const handleLookupEmployeeByNif = async (e) => {
    e.preventDefault();
    setEmployeeLookupMsg('');
    setSelectedEmployee(null);
    const nif = employeeNifQuery.trim();
    if (!nif) return;

    try {
      const found = await getEmployeeByNif(nif);
      if (found) {
        setSelectedEmployee(found);
      } else {
        setEmployeeLookupMsg(`No se encontró ningún empleado con NIF/ID "${nif}".`);
      }
    } catch (error) {
      console.error('Error consultando empleado por NIF:', error);
      setEmployeeLookupMsg('Error al consultar el empleado a través del Gateway.');
    }
  };

  // --- CRUD PRODUCTOS (ms-productos :3003) ---
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const normalizedPrice = Number(
        String(productForm.precio).replace(',', '.').trim(),
      );
      const categoryNum = Number(productForm.category_id);
      const selectedCat = categories.find(
        (cat) => Number(cat.id) === categoryNum,
      );

      const payload = {
        ...productForm,
        precio: Number.isFinite(normalizedPrice) ? normalizedPrice : 0,
        category_id: categoryNum,
        categoryId: categoryNum,
        categoria: selectedCat?.nombre ?? null,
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
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-amber-400">
            Panel de Administración y Control
          </h1>
          <p className="text-slate-400">
            Gestión integral de &quot;La Casa de la Abuela&quot; sobre microservicios
          </p>
        </div>
        <button
          type="button"
          onClick={loadData}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2 rounded-lg text-sm font-semibold transition"
        >
          Actualizar datos
        </button>
      </div>

      {errorMsg && (
        <div className="mb-6 bg-rose-500/15 border border-rose-500/40 text-rose-300 px-4 py-3 rounded-xl text-sm flex items-center justify-between gap-4">
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={loadData}
            className="underline font-semibold text-rose-200 hover:text-white"
          >
            Reintentar
          </button>
        </div>
      )}

      {/* Navegación por pestañas */}
      <div className="flex flex-wrap gap-2 border-b border-slate-800 mb-8 pb-3">
        <button
          type="button"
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
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'orders'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Mesas ({tables.length}) y Comandas ({orders.length})
        </button>
        <button
          type="button"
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
          type="button"
          onClick={() => setActiveTab('categories')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'categories'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Categorías {categories.length > 0 ? `(${categories.length})` : ''}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('purchases')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'purchases'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Proveedores ({suppliers.length}) y Compras ({purchasesCount})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('events')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'events'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Calendario de Eventos
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('clients')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'clients'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Clientes ({clients.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('employees')}
          className={`px-4 py-2 font-semibold rounded-lg transition ${
            activeTab === 'employees'
              ? 'bg-amber-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Empleados ({employees.length})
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

      {/* CONTENIDO: MESAS Y COMANDAS */}
      {activeTab === 'orders' && (
        <div className="space-y-8 mb-8">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-amber-400">Salón y Mesas</h2>
              <form onSubmit={handleCreateTable} className="flex flex-wrap gap-3">
                <input
                  type="text"
                  placeholder="Número de mesa (ej. M1, Terraza 2)"
                  value={tableForm.numero}
                  onChange={(e) => setTableForm({ ...tableForm, numero: e.target.value })}
                  required
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
                />
                <select
                  value={tableForm.estado}
                  onChange={(e) => setTableForm({ ...tableForm, estado: e.target.value })}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="libre">libre</option>
                  <option value="ocupada">ocupada</option>
                </select>
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-4 py-2 text-sm transition"
                >
                  Añadir Mesa
                </button>
              </form>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {tables.length === 0 ? (
                <p className="col-span-full text-sm text-slate-400">
                  No hay mesas registradas.
                </p>
              ) : (
                tables.map((t) => {
                  const isOcupada = t.estado === 'ocupada';
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleToggleTableEstado(t)}
                      className={`p-4 rounded-xl border text-left transition ${
                        isOcupada
                          ? 'bg-rose-500/15 border-rose-500/40 text-rose-200 hover:bg-rose-500/25'
                          : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200 hover:bg-emerald-500/25'
                      }`}
                    >
                      <p className="font-bold text-white">{t.numero}</p>
                      <p className="text-xs uppercase mt-1">{t.estado}</p>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-amber-400">
                  Comandas de Clientes ({filteredOrders.length})
                </h3>
                <p className="text-xs text-slate-400">
                  Supervisión en tiempo real y actualización de estado/cobro
                </p>
              </div>
              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="todos">Todos los estados</option>
                {ESTADOS_COMANDA.map((est) => (
                  <option key={est} value={est}>
                    {est}
                  </option>
                ))}
              </select>
            </div>
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Mesa</th>
                  <th className="p-4">Ítems</th>
                  <th className="p-4">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400">
                      No hay comandas para mostrar.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-4 font-mono text-xs text-slate-400">#{order.id}</td>
                      <td className="p-4 font-semibold text-white">
                        {order.mesa?.numero ||
                          tableNumeroById.get(Number(order.tableId)) ||
                          `Mesa #${order.tableId}`}
                      </td>
                      <td className="p-4 text-sm text-slate-300">
                        {(order.items || [])
                          .map(
                            (it) =>
                              `${it.cantidad}x ${
                                productNameById.get(Number(it.productId)) ||
                                `Prod #${it.productId}`
                              }${it.observaciones ? ` (${it.observaciones})` : ''}`,
                          )
                          .join(', ') || '—'}
                      </td>
                      <td className="p-4">
                        <select
                          value={order.estado || 'pendiente'}
                          onChange={(e) => handleChangeOrderEstado(order.id, e.target.value)}
                          className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500"
                        >
                          {ESTADOS_COMANDA.map((est) => (
                            <option key={est} value={est}>
                              {est}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENIDO: GESTIÓN DE CARTA */}
      {activeTab === 'products' && (
        <div>
          <form
            onSubmit={handleProductSubmit}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-800 mb-8 space-y-4"
          >
            <h2 className="text-xl font-bold text-amber-400">
              {editingProductId ? 'Editar Plato' : 'Añadir Nuevo Plato'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="Nombre del plato"
                value={productForm.nombre}
                onChange={(e) => setProductForm({ ...productForm, nombre: e.target.value })}
                required
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Precio (€)"
                value={productForm.precio}
                onChange={(e) => setProductForm({ ...productForm, precio: e.target.value })}
                required
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <select
                value={productForm.category_id}
                onChange={(e) => setProductForm({ ...productForm, category_id: e.target.value })}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              >
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <option key={cat.id} value={String(cat.id)}>
                      {cat.nombre}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="1">Entrantes</option>
                    <option value="2">Principales</option>
                    <option value="3">Postres</option>
                    <option value="4">Bebidas</option>
                  </>
                )}
              </select>
              <label className="flex items-center gap-2 text-sm text-slate-300 bg-slate-800 border border-slate-700 rounded-lg px-3">
                <input
                  type="checkbox"
                  checked={Boolean(productForm.disponible)}
                  onChange={(e) =>
                    setProductForm({ ...productForm, disponible: e.target.checked })
                  }
                />
                Disponible en carta
              </label>
            </div>
            <textarea
              placeholder="Descripción del plato"
              value={productForm.descripcion}
              onChange={(e) => setProductForm({ ...productForm, descripcion: e.target.value })}
              rows={2}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
            />
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-6 py-2.5 transition"
              >
                {editingProductId ? 'Guardar Cambios' : 'Añadir Plato'}
              </button>
              {editingProductId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingProductId(null);
                    setProductForm(INITIAL_PRODUCT_FORM);
                  }}
                  className="bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg px-4 py-2.5 transition"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">Plato</th>
                  <th className="p-4">Categoría</th>
                  <th className="p-4">Precio</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-6 text-center text-slate-400">
                      No hay platos registrados.
                    </td>
                  </tr>
                ) : (
                  products.map((prod) => (
                    <tr key={prod.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-4">
                        <p className="font-semibold text-white">{prod.nombre}</p>
                        {prod.descripcion && (
                          <p className="text-xs text-slate-400">{prod.descripcion}</p>
                        )}
                      </td>
                      <td className="p-4 text-sm text-slate-300">
                        {resolveCategoryName(prod)}
                      </td>
                      <td className="p-4 font-semibold text-amber-400">
                        {Number(prod.precio || 0).toFixed(2)} €
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => handleToggleDisponibilidad(prod)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                            prod.disponible
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                              : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          }`}
                        >
                          {prod.disponible ? 'Disponible' : 'No disponible'}
                        </button>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleEditProduct(prod)}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(prod.id)}
                          className="bg-rose-600/80 hover:bg-rose-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENIDO: CATEGORÍAS */}
      {activeTab === 'categories' && (
        <div className="mb-8">
          <CategoriasManager onUpdated={loadData} />
        </div>
      )}

      {/* CONTENIDO: PROVEEDORES (DISPONIBILIDAD) Y ACCESO A /proveedores */}
      {activeTab === 'purchases' && (
        <div className="space-y-6 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-amber-400">
                Disponibilidad de Proveedores
              </h2>
              <p className="text-sm text-slate-400">
                {suppliers.length} proveedores · {purchasesCount} órdenes de compra en ERP
              </p>
            </div>
            <a
              href="/proveedores"
              className="bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-5 py-2.5 text-sm transition"
            >
              Abrir Proveedores (ERP)
            </a>
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">Proveedor</th>
                  <th className="p-4">Contacto</th>
                  <th className="p-4">Disponibilidad</th>
                  <th className="p-4 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {suppliers.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400">
                      No hay proveedores registrados.
                    </td>
                  </tr>
                ) : (
                  suppliers.map((sup) => {
                    const disponible = sup.activo !== false;
                    return (
                      <tr key={sup.id} className="hover:bg-slate-800/50 transition">
                        <td className="p-4">
                          <p className="font-semibold text-white">{sup.nombre}</p>
                          {sup.cif && (
                            <p className="text-xs font-mono text-slate-400">{sup.cif}</p>
                          )}
                        </td>
                        <td className="p-4 text-sm text-slate-300">
                          {sup.telefono || sup.email || '—'}
                        </td>
                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              disponible
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            }`}
                          >
                            {disponible ? 'Disponible' : 'No disponible'}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleToggleSupplierActivo(sup)}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition"
                          >
                            {disponible ? 'Marcar no disponible' : 'Marcar disponible'}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENIDO: CALENDARIO DE EVENTOS */}
      {activeTab === 'events' && (
        <div className="space-y-8 mb-8">
          <form
            onSubmit={handleEventSubmit}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4"
          >
            <h2 className="text-xl font-bold text-amber-400">
              {editingEventId ? 'Editar Evento' : 'Nuevo Evento'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Título del evento"
                value={eventForm.titulo}
                onChange={(e) => setEventForm({ ...eventForm, titulo: e.target.value })}
                required
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                type="date"
                value={eventForm.fecha}
                onChange={(e) => setEventForm({ ...eventForm, fecha: e.target.value })}
                required
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                type="time"
                value={eventForm.hora}
                onChange={(e) => setEventForm({ ...eventForm, hora: e.target.value })}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                type="text"
                placeholder="Ubicación"
                value={eventForm.ubicacion}
                onChange={(e) => setEventForm({ ...eventForm, ubicacion: e.target.value })}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                type="number"
                placeholder="Aforo máximo"
                value={eventForm.aforoMaximo}
                onChange={(e) =>
                  setEventForm({ ...eventForm, aforoMaximo: e.target.value })
                }
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              />
              <input
                type="number"
                step="0.01"
                placeholder="Precio entrada (€)"
                value={eventForm.precioEntrada}
                onChange={(e) =>
                  setEventForm({ ...eventForm, precioEntrada: e.target.value })
                }
                className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <textarea
              placeholder="Descripción"
              value={eventForm.descripcion}
              onChange={(e) =>
                setEventForm({ ...eventForm, descripcion: e.target.value })
              }
              rows={2}
              className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
            />
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-sm text-slate-300">
                <input
                  type="checkbox"
                  checked={Boolean(eventForm.destacado)}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, destacado: e.target.checked })
                  }
                />
                Publicado / Destacado en Home
              </label>
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-6 py-2.5 transition"
              >
                {editingEventId ? 'Guardar Cambios' : 'Crear Evento'}
              </button>
              {editingEventId && (
                <button
                  type="button"
                  onClick={handleCancelEditEvent}
                  className="bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg px-4 py-2.5 transition"
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">Evento</th>
                  <th className="p-4">Fecha</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {events.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400">
                      No hay eventos registrados.
                    </td>
                  </tr>
                ) : (
                  events.map((ev) => (
                    <tr key={ev.id} className="hover:bg-slate-800/50 transition">
                      <td className="p-4">
                        <p className="font-semibold text-white">{ev.titulo}</p>
                        {ev.ubicacion && (
                          <p className="text-xs text-slate-400">{ev.ubicacion}</p>
                        )}
                      </td>
                      <td className="p-4 text-sm text-slate-300">
                        {ev.fecha || '—'} {ev.hora ? `· ${ev.hora}` : ''}
                      </td>
                      <td className="p-4">
                        <select
                          value={ev.estado || 'programado'}
                          onChange={(e) => handleChangeEventEstado(ev.id, e.target.value)}
                          className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1 text-xs"
                        >
                          <option value="programado">programado</option>
                          <option value="publicado">publicado</option>
                          <option value="cancelado">cancelado</option>
                        </select>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleEditEvent(ev)}
                          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(ev.id)}
                          className="bg-rose-600/80 hover:bg-rose-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENIDO: CLIENTES */}
      {activeTab === 'clients' && (
        <div className="space-y-6 mb-8">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-amber-400">Clientes (Gateway)</h2>
              <input
                type="text"
                placeholder="Filtrar por NIF, nombre, email..."
                value={clientFilter}
                onChange={(e) => setClientFilter(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <form onSubmit={handleLookupClientByNif} className="flex flex-wrap gap-3">
              <input
                type="text"
                placeholder="Consulta exacta por NIF/ID"
                value={clientNifQuery}
                onChange={(e) => setClientNifQuery(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-4 py-2 text-sm"
              >
                Buscar NIF
              </button>
            </form>

            {clientLookupMsg && (
              <p className="text-sm text-amber-300">{clientLookupMsg}</p>
            )}
            {selectedClient && (
              <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 text-sm">
                <p className="font-bold text-white">{selectedClient.nombre}</p>
                <p className="text-slate-300">
                  NIF: {selectedClient.nif} · Email: {selectedClient.email || '—'} · Tel:{' '}
                  {selectedClient.telefono || '—'}
                </p>
              </div>
            )}
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">NIF/ID</th>
                  <th className="p-4">Nombre</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Teléfono</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {loadingGateway ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400">
                      Cargando clientes...
                    </td>
                  </tr>
                ) : filteredClients.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400">
                      No hay clientes para mostrar.
                    </td>
                  </tr>
                ) : (
                  filteredClients.map((c, idx) => (
                    <tr key={c.id ?? c.nif ?? idx} className="hover:bg-slate-800/50">
                      <td className="p-4 font-mono text-xs text-slate-300">{c.nif}</td>
                      <td className="p-4 font-semibold text-white">{c.nombre}</td>
                      <td className="p-4 text-sm text-slate-300">{c.email || '—'}</td>
                      <td className="p-4 text-sm text-slate-300">{c.telefono || '—'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CONTENIDO: EMPLEADOS */}
      {activeTab === 'employees' && (
        <div className="space-y-6 mb-8">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-amber-400">Empleados (Gateway)</h2>
              <div className="flex flex-wrap gap-3">
                <select
                  value={employeeRoleFilter}
                  onChange={(e) => setEmployeeRoleFilter(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm"
                >
                  {employeeRoles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Filtrar por NIF, nombre, rol..."
                  value={employeeFilter}
                  onChange={(e) => setEmployeeFilter(e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </div>

            <form onSubmit={handleLookupEmployeeByNif} className="flex flex-wrap gap-3">
              <input
                type="text"
                placeholder="Consulta exacta por NIF/ID"
                value={employeeNifQuery}
                onChange={(e) => setEmployeeNifQuery(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-lg px-4 py-2 text-sm"
              >
                Buscar NIF
              </button>
            </form>

            {employeeLookupMsg && (
              <p className="text-sm text-amber-300">{employeeLookupMsg}</p>
            )}
            {selectedEmployee && (
              <div className="bg-slate-800/70 border border-slate-700 rounded-xl p-4 text-sm">
                <p className="font-bold text-white">{selectedEmployee.nombre}</p>
                <p className="text-slate-300">
                  NIF: {selectedEmployee.nif} · Rol: {selectedEmployee.rol || '—'} · Email:{' '}
                  {selectedEmployee.email || '—'}
                </p>
              </div>
            )}
          </div>

          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-800 text-amber-400">
                <tr>
                  <th className="p-4">NIF/ID</th>
                  <th className="p-4">Nombre</th>
                  <th className="p-4">Rol</th>
                  <th className="p-4">Email</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {loadingGateway ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400">
                      Cargando empleados...
                    </td>
                  </tr>
                ) : filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400">
                      No hay empleados para mostrar.
                    </td>
                  </tr>
                ) : (
                  filteredEmployees.map((emp, idx) => (
                    <tr key={emp.id ?? emp.nif ?? idx} className="hover:bg-slate-800/50">
                      <td className="p-4 font-mono text-xs text-slate-300">{emp.nif}</td>
                      <td className="p-4 font-semibold text-white">{emp.nombre}</td>
                      <td className="p-4 text-sm text-slate-300">{emp.rol || '—'}</td>
                      <td className="p-4 text-sm text-slate-300">{emp.email || '—'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}