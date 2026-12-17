import { useEffect, useMemo, useState } from 'react';
import {
  getCategories,
  createCategory,
  updateCategory,
} from '../services/api'; 

const INITIAL_FORM = {
  nombre: '',
  descripcion: '',
};

export default function CategoriasManager() {
  const [categorias, setCategorias] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const cargarCategorias = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getCategories();
      setCategorias(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err?.message || 'No se pudieron cargar las categorías.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarCategorias();
  }, []);

  const categoriasFiltradas = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return categorias;
    return categorias.filter(
      (cat) =>
        String(cat.nombre || '').toLowerCase().includes(term) ||
        String(cat.descripcion || '').toLowerCase().includes(term) ||
        String(cat.id ?? '').includes(term),
    );
  }, [categorias, search]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (categoria) => {
    setEditingId(categoria.id);
    setForm({
      nombre: categoria.nombre ?? '',
      descripcion: categoria.descripcion ?? '',
    });
    setError('');
    setSuccess('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(INITIAL_FORM);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const nombreTrimmed = form.nombre.trim();
    if (!nombreTrimmed) {
      setError('El nombre de la categoría es obligatorio.');
      return;
    }

    if (nombreTrimmed.length > 100) {
      setError('El nombre no puede superar los 100 caracteres.');
      return;
    }

    setSubmitting(true);
    try {
      if (editingId !== null) {
        await updateCategory(editingId, {
          nombre: nombreTrimmed,
          descripcion: form.descripcion,
        });
        setSuccess(`Categoría #${editingId} actualizada correctamente.`);
      } else {
        await createCategory({
          nombre: nombreTrimmed,
          descripcion: form.descripcion,
        });
        setSuccess('Categoría creada correctamente.');
      }

      setEditingId(null);
      setForm(INITIAL_FORM);
      await cargarCategorias();
    } catch (err) {
      setError(err?.message || 'Ocurrió un error al guardar la categoría.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="space-y-6 text-slate-100">
      {/* Formulario Crear / Editar */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            {editingId !== null
              ? `Editar Categoría #${editingId}`
              : 'Nueva Categoría'}
          </h2>
          {editingId !== null && (
            <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
              Modo edición
            </span>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="mb-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300"
          >
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="categoria-nombre"
              className="mb-1 block text-sm font-medium text-slate-300"
            >
              Nombre *
            </label>
            <input
              id="categoria-nombre"
              name="nombre"
              type="text"
              maxLength={100}
              required
              value={form.nombre}
              onChange={handleChange}
              placeholder="Ej. Entrantes, Principales, Postres, Bebidas"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-500"
            />
          </div>

          <div>
            <label
              htmlFor="categoria-descripcion"
              className="mb-1 block text-sm font-medium text-slate-300"
            >
              Descripción
            </label>
            <input
              id="categoria-descripcion"
              name="descripcion"
              type="text"
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Descripción opcional de la categoría"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none transition focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting
                ? 'Guardando...'
                : editingId !== null
                  ? 'Guardar cambios'
                  : 'Crear categoría'}
            </button>

            {editingId !== null && (
              <button
                type="button"
                onClick={handleCancelEdit}
                disabled={submitting}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Tabla de Categorías */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-sm">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">
              Listado de Categorías ({categoriasFiltradas.length})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar categoría..."
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-white placeholder-slate-500 outline-none focus:border-amber-500"
            />
            <button
              type="button"
              onClick={cargarCategorias}
              disabled={loading}
              className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-800 disabled:opacity-50"
            >
              {loading ? 'Actualizando...' : 'Refrescar'}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-2.5 pr-4">ID</th>
                <th className="py-2.5 pr-4">Nombre</th>
                <th className="py-2.5 pr-4">Descripción</th>
                <th className="py-2.5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {categoriasFiltradas.map((cat) => (
                <tr key={cat.id} className="transition hover:bg-slate-800/40">
                  <td className="py-3 pr-4 font-mono text-xs text-slate-400">
                    {cat.id}
                  </td>
                  <td className="py-3 pr-4 font-medium text-white">
                    {cat.nombre}
                  </td>
                  <td className="py-3 pr-4 text-slate-300">
                    {cat.descripcion || '—'}
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleEdit(cat)}
                      className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 transition hover:bg-amber-500/20"
                    >
                      Editar
                    </button>
                  </td>
                </tr>
              ))}

              {!loading && categoriasFiltradas.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-slate-400">
                    {search.trim()
                      ? 'No hay categorías que coincidan con la búsqueda.'
                      : 'No hay categorías registradas todavía.'}
                  </td>
                </tr>
              )}

              {loading && categorias.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-slate-400">
                    Cargando categorías...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}