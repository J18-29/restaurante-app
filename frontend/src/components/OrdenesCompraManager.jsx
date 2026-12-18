import { useState, useEffect, useMemo } from 'react';
import {
  getSuppliers,
  getPurchases,
  createPurchase,
  markPurchaseReceived,
  deletePurchase,
} from '../services/api';

const INITIAL_FORM = {
  supplierId: '',
  descripcion: '',
  costo: '',
};

const ESTADOS_VALIDOS = ['pendiente', 'aprobada', 'recibida', 'cancelada'];

const normalizeEstado = (estado) => {
  const value = String(estado || 'pendiente').toLowerCase();
  return ESTADOS_VALIDOS.includes(value) ? value : 'pendiente';
};

export default function OrdenesCompraManager() {
  const [suppliers, setSuppliers] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [statusFilter, setStatusFilter] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadOrdersData = async () => {
    setLoading(true);
    setFeedback({ type: '', message: '' });
    try {
      const [supData, purData] = await Promise.all([
        getSuppliers(),
        getPurchases(),
      ]);
      setSuppliers(Array.isArray(supData) ? supData : []);
      setPurchases(Array.isArray(purData) ? purData : []);
    } catch (error) {
      console.error('Error cargando órdenes de compra:', error);
      setFeedback({
        type: 'error',
        message: 'No se pudieron cargar las órdenes de compra.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrdersData();
  }, []);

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

  const filteredPurchases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return purchases.filter((pur) => {
      const estado = normalizeEstado(pur.estado);
      if (statusFilter !== 'todos' && estado !== statusFilter) return false;
      if (!q) return true;
      return [pur.id, pur.supplierName, pur.description, pur.descripcion, estado]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q));
    });
  }, [purchases, statusFilter, searchQuery]);

  const totalPendiente = useMemo(
    () =>
      purchases
        .filter((p) => normalizeEstado(p.estado) === 'pendiente')
        .reduce((acc, p) => acc + Number(p.cost ?? p.costo ?? 0), 0),
    [purchases],
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    const supplierIdNum = Number(form.supplierId);
    const costoNum = Number(String(form.costo).replace(',', '.').trim());

    if (!Number.isFinite(supplierIdNum) || supplierIdNum <= 0) {
      setFeedback({
        type: 'error',
        message: 'Selecciona un proveedor válido.',
      });
      return;
    }

    setSubmitting(true);
    try {
      await createPurchase({
        supplierId: supplierIdNum,
        descripcion: form.descripcion.trim(),
        costo: Number.isFinite(costoNum) ? costoNum : 0,
      });
      setForm(INITIAL_FORM);
      setFeedback({
        type: 'success',
        message: 'Orden de compra registrada correctamente.',
      });
      await loadOrdersData();
    } catch (error) {
      console.error('Error al crear orden de compra:', error);
      setFeedback({
        type: 'error',
        message: error?.message || 'Error al registrar la orden de compra.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleReceive = async (id) => {
    setFeedback({ type: '', message: '' });
    try {
      await markPurchaseReceived(id);
      setFeedback({
        type: 'success',
        message: `Orden #${id} marcada como recibida.`,
      });
      await loadOrdersData();
    } catch (error) {
      console.error('Error al marcar orden recibida:', error);
      setFeedback({
        type: 'error',
        message: error?.message || 'No se pudo actualizar la orden.',
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`¿Eliminar la orden de compra #${id}?`)) return;
    setFeedback({ type: '', message: '' });
    try {
      await deletePurchase(id);
      setFeedback({
        type: 'success',
        message: `Orden #${id} eliminada.`,
      });
      await loadOrdersData();
    } catch (error) {
      console.error('Error al eliminar orden:', error);
      setFeedback({
        type: 'error',
        message: error?.message || 'No se pudo eliminar la orden.',
      });
    }
  };

  const getEstadoBadgeClass = (estado) => {
    switch (estado) {
      case 'recibida':
        return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
      case 'aprobada':
        return 'bg-sky-500/20 text-sky-400 border border-sky-500/30';
      case 'cancelada':
        return 'bg-rose-500/20 text-rose-400 border border-rose-500/30';
      default:
        return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {feedback.message && (
        <div
          className={`px-4 py-3 rounded-xl text-sm border ${
            feedback.type === 'success'
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
          }`}
        >
          {feedback.message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 p-6 rounded-2xl border border-slate-800"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-xl font-bold text-amber-400">
            Nueva Orden de Compra
          </h2>
          <span className="text-xs text-slate-400">
            Pendiente por recibir:{' '}
            <strong className="text-amber-300">
              {totalPendiente.toFixed(2)} €
            </strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select
            value={form.supplierId}
            onChange={(e) => setForm({ ...form, supplierId: e.target.value })}
            required
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">Seleccionar proveedor...</option>
            {availableSuppliers.map((sup) => (
              <option key={sup.id} value={sup.id}>
                {sup.nombre}{' '}
                {sup.tipo_producto ? `(${sup.tipo_producto})` : ''}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Descripción (ej. 5 cajas de vino)"
            value={form.descripcion}
            onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            required
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500 md:col-span-2"
          />

          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="Costo (€)"
            value={form.costo}
            onChange={(e) => setForm({ ...form, costo: e.target.value })}
            required
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-4 bg-amber-600 hover:bg-amber-500 disabled:opacity-60 text-white font-semibold rounded-lg px-6 py-2.5 transition"
        >
          {submitting ? 'Registrando...' : 'Registrar Orden de Compra'}
        </button>
      </form>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-amber-400">
            Listado de Órdenes de Compra ({filteredPurchases.length})
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="todos">Todos los estados</option>
              <option value="pendiente">Pendiente</option>
              <option value="aprobada">Aprobada</option>
              <option value="recibida">Recibida</option>
              <option value="cancelada">Cancelada</option>
            </select>

            <input
              type="search"
              placeholder="Buscar proveedor o pedido..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
            />

            <button
              type="button"
              onClick={loadOrdersData}
              className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 text-sm font-semibold transition"
            >
              Refrescar
            </button>
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-800 text-amber-400">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Proveedor</th>
              <th className="p-4">Descripción</th>
              <th className="p-4">Costo</th>
              <th className="p-4">Estado</th>
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading && purchases.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-slate-400">
                  Cargando órdenes de compra...
                </td>
              </tr>
            ) : filteredPurchases.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-slate-400">
                  No hay órdenes de compra para mostrar.
                </td>
              </tr>
            ) : (
              filteredPurchases.map((pur) => {
                const estado = normalizeEstado(pur.estado);
                const cost = Number(pur.cost ?? pur.costo ?? 0);
                return (
                  <tr key={pur.id} className="hover:bg-slate-800/50 transition">
                    <td className="p-4 font-mono text-xs text-slate-400">
                      #{pur.id}
                    </td>
                    <td className="p-4 font-semibold text-white">
                      {pur.supplierName || `Proveedor #${pur.supplierId}`}
                    </td>
                    <td className="p-4 text-slate-300">
                      {pur.description || pur.descripcion || `Orden #${pur.id}`}
                    </td>
                    <td className="p-4 font-bold text-amber-400">
                      {(Number.isFinite(cost) ? cost : 0).toFixed(2)} €
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getEstadoBadgeClass(estado)}`}
                      >
                        {estado}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-3">
                      {estado === 'pendiente' && (
                        <button
                          type="button"
                          onClick={() => handleReceive(pur.id)}
                          className="text-emerald-400 hover:underline font-semibold text-sm"
                        >
                          Recibir
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(pur.id)}
                        className="text-rose-400 hover:underline font-semibold text-sm"
                      >
                        Eliminar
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
  );
}