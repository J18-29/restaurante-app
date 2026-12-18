import { useState, useEffect, useMemo } from 'react';
import {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} from '../services/api';

const INITIAL_FORM = {
  nombre: '',
  contacto: '',
  telefono: '',
  email: '',
  direccion: '',
  cif: '',
  notas: '',
  activo: true,
};

export default function ProveedoresManager({ onSuppliersChange }) {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadSuppliers = async () => {
    setLoading(true);
    try {
      const data = await getSuppliers();
      const list = Array.isArray(data) ? data : [];
      setSuppliers(list);
      if (typeof onSuppliersChange === 'function') {
        onSuppliersChange(list.length);
      }
    } catch (error) {
      console.error('Error cargando proveedores:', error);
      setFeedback({
        type: 'error',
        message: 'No se pudieron cargar los proveedores.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const filteredSuppliers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return suppliers;
    return suppliers.filter((s) =>
      [s.id, s.nombre, s.contacto, s.telefono, s.email, s.cif, s.direccion]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q)),
    );
  }, [suppliers, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });
    setSubmitting(true);

    const payload = {
      nombre: form.nombre.trim(),
      contacto: form.contacto.trim() || null,
      telefono: form.telefono.trim() || null,
      email: form.email.trim() || null,
      direccion: form.direccion.trim() || null,
      cif: form.cif.trim() || null,
      notas: form.notas.trim() || null,
      activo: Boolean(form.activo),
    };

    try {
      if (editingId) {
        await updateSupplier(editingId, payload);
        setFeedback({ type: 'success', message: 'Proveedor actualizado.' });
        setEditingId(null);
      } else {
        await createSupplier(payload);
        setFeedback({ type: 'success', message: 'Proveedor registrado.' });
      }
      setForm(INITIAL_FORM);
      await loadSuppliers();
    } catch (error) {
      console.error('Error guardando proveedor:', error);
      setFeedback({
        type: 'error',
        message: error?.message || 'Error al guardar el proveedor.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (sup) => {
    setEditingId(sup.id);
    setForm({
      nombre: sup.nombre || '',
      contacto: sup.contacto || '',
      telefono: sup.telefono || '',
      email: sup.email || '',
      direccion: sup.direccion || '',
      cif: sup.cif || '',
      notas: sup.notas || '',
      activo: sup.activo !== false,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`¿Eliminar el proveedor #${id}?`)) return;
    setFeedback({ type: '', message: '' });
    try {
      await deleteSupplier(id);
      setFeedback({ type: 'success', message: 'Proveedor eliminado.' });
      await loadSuppliers();
    } catch (error) {
      console.error('Error eliminando proveedor:', error);
      setFeedback({
        type: 'error',
        message:
          error?.message ||
          'No se pudo eliminar el proveedor (puede tener órdenes de compra asociadas).',
      });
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
        <h2 className="text-xl font-bold text-amber-400 mb-4">
          {editingId ? `Editar Proveedor #${editingId}` : 'Nuevo Proveedor'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Nombre / Razón social *"
            value={form.nombre}
            onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            required
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 md:col-span-2 outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            type="text"
            placeholder="Persona de contacto"
            value={form.contacto}
            onChange={(e) => setForm({ ...form, contacto: e.target.value })}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            type="text"
            placeholder="CIF / NIF"
            value={form.cif}
            onChange={(e) => setForm({ ...form, cif: e.target.value })}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            type="text"
            placeholder="Teléfono"
            value={form.telefono}
            onChange={(e) => setForm({ ...form, telefono: e.target.value })}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-amber-500"
          />
          <input
            type="text"
            placeholder="Dirección"
            value={form.direccion}
            onChange={(e) => setForm({ ...form, direccion: e.target.value })}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 md:col-span-2 outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <input
          type="text"
          placeholder="Notas (horarios de entrega, condiciones...)"
          value={form.notas}
          onChange={(e) => setForm({ ...form, notas: e.target.value })}
          className="bg-slate-800 border border-slate-700 text-white rounded-lg p-2.5 w-full mt-3 outline-none focus:ring-2 focus:ring-amber-500"
        />
        <label className="mt-3 inline-flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={Boolean(form.activo)}
            onChange={(e) => setForm({ ...form, activo: e.target.checked })}
            className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
          />
          <span>Proveedor activo</span>
        </label>
        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="bg-amber-600 hover:bg-amber-500 disabled:opacity-60 text-white font-semibold rounded-lg px-6 py-2.5 transition"
          >
            {submitting
              ? 'Guardando...'
              : editingId
                ? 'Guardar Cambios'
                : 'Añadir Proveedor'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(INITIAL_FORM);
              }}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg px-5 py-2.5 transition"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-amber-400">
            Proveedores ({filteredSuppliers.length})
          </h3>
          <input
            type="search"
            placeholder="Buscar proveedor, contacto, CIF..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-800 text-amber-400">
            <tr>
              <th className="p-4">Proveedor</th>
              <th className="p-4">Contacto / CIF</th>
              <th className="p-4">Teléfono / Email</th>
              <th className="p-4">Estado</th>
              <th className="p-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading && suppliers.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-slate-400">
                  Cargando proveedores...
                </td>
              </tr>
            ) : filteredSuppliers.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-slate-400">
                  No hay proveedores registrados.
                </td>
              </tr>
            ) : (
              filteredSuppliers.map((sup) => (
                <tr key={sup.id} className="hover:bg-slate-800/50 transition">
                  <td className="p-4 font-semibold text-white">
                    {sup.nombre}
                    {sup.direccion && (
                      <p className="text-xs font-normal text-slate-400">
                        {sup.direccion}
                      </p>
                    )}
                  </td>
                  <td className="p-4 text-sm text-slate-300">
                    {[sup.contacto, sup.cif].filter(Boolean).join(' · ') || '—'}
                  </td>
                  <td className="p-4 text-sm text-slate-300">
                    {[sup.telefono, sup.email].filter(Boolean).join(' · ') || '—'}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        sup.activo !== false
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {sup.activo !== false ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(sup)}
                      className="text-amber-400 hover:underline font-semibold text-sm"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(sup.id)}
                      className="text-rose-400 hover:underline font-semibold text-sm"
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
  );
}