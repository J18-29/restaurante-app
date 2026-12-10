import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruckFast, faWallet, faPlus, faCheck, faTrash, faSearch } from '@fortawesome/free-solid-svg-icons';
import {
    getSuppliers,
    getPurchases,
    createPurchase,
    markPurchaseReceived,
    deletePurchase,
} from '../services/supplierService';

const SuppliersView = () => {
    const [suppliers, setSuppliers] = useState([]);
    const [purchases, setPurchases] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('PENDIENTE');
    const [formData, setFormData] = useState({
        supplier_id: '',
        descripcion_pedido: '',
        costo: '',
    });

    useEffect(() => {
        loadData();
    }, []);

    const refreshPurchases = async () => {
        const purchasesData = await getPurchases();
        setPurchases(Array.isArray(purchasesData) ? purchasesData : []);
    };

    const loadData = async () => {
        const suppliersData = await getSuppliers();
        const safeSuppliers = Array.isArray(suppliersData) ? suppliersData : [];
        const uniqueSuppliers = safeSuppliers.filter(
            (s, index, self) =>
                index === self.findIndex((t) => t.id === s.id || t.nombre === s.nombre)
        );
        setSuppliers(uniqueSuppliers);

        await refreshPurchases();
    };

    const handleCreatePurchase = async (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            supplier_id: Number(formData.supplier_id),
            costo: Number(formData.costo),
        };
        const success = await createPurchase(payload);
        if (success) {
            alert('¡Pedido a proveedor registrado con éxito!');
            setFormData({ supplier_id: '', descripcion_pedido: '', costo: '' });
            await refreshPurchases();
        } else {
            alert('Error al registrar el pedido');
        }
    };

    const handleMarkReceived = async (id) => {
        const success = await markPurchaseReceived(id);
        if (success) {
            alert('¡Mercancía recibida y stock de cocina actualizado automáticamente!');
            await refreshPurchases();
        }
    };

    const handleDeletePurchase = async (id) => {
        if (!window.confirm('¿Estás seguro de eliminar este registro del historial?')) return;
        const success = await deletePurchase(id);
        if (success) {
            await refreshPurchases();
        } else {
            alert('Error al eliminar el registro en el servidor');
        }
    };

    const filteredPurchases = purchases.filter((p) => {
        const providerName = String(p.proveedor_nombre || '').toLowerCase();
        const description = String(p.descripcion_pedido || '').toLowerCase();
        const matchesSearch =
            providerName.includes(searchTerm.toLowerCase()) ||
            description.includes(searchTerm.toLowerCase());
        const estado = String(p.estado || '').toUpperCase();
        const matchesStatus = statusFilter === 'ALL' || estado === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const totalGastado = purchases.reduce((acc, p) => acc + (parseFloat(p.costo) || 0), 0);

    return (
        <div className="min-h-screen bg-[#fefae0] p-6 text-amber-950">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-amber-900 mb-1 flex items-center gap-3 font-serif">
                        <FontAwesomeIcon icon={faTruckFast} className="text-amber-700" />
                        Módulo ERP: Proveedores y Compras
                    </h1>
                    <p className="text-amber-800 text-sm font-medium">
                        Gestión de suministros, control de costes y recepción de mercancía.
                    </p>
                </div>

                {/* Tarjeta de métrica financiera */}
                <div className="bg-white p-6 rounded-2xl border border-amber-200 mb-6 flex justify-between items-center shadow-md">
                    <div>
                        <p className="text-amber-800 text-xs font-bold uppercase tracking-wider">
                            Gasto Total en Suministros
                        </p>
                        <h3 className="text-3xl font-black text-emerald-700 mt-1">
                            {totalGastado.toFixed(2)} €
                        </h3>
                    </div>
                    <div className="bg-amber-100 p-4 rounded-2xl border border-amber-200 text-amber-800 text-2xl flex items-center justify-center">
                        <FontAwesomeIcon icon={faWallet} />
                    </div>
                </div>

                {/* Formulario de alta */}
                <div className="bg-white p-6 rounded-2xl border border-amber-200 mb-8 shadow-md">
                    <h2 className="text-xl font-bold mb-4 text-amber-900 flex items-center gap-2 font-serif">
                        <FontAwesomeIcon icon={faPlus} className="text-amber-700" />
                        Realizar Nuevo Pedido a Proveedor
                    </h2>
                    <form onSubmit={handleCreatePurchase} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <select
                            value={formData.supplier_id}
                            onChange={(e) => setFormData({ ...formData, supplier_id: e.target.value })}
                            className="bg-amber-50/70 p-3 rounded-xl border border-amber-300 text-amber-950 font-medium focus:outline-none focus:border-amber-600 cursor-pointer"
                            required
                        >
                            <option value="">Seleccionar Proveedor...</option>
                            {suppliers.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.nombre} ({s.tipo_producto})
                                </option>
                            ))}
                        </select>

                        <input
                            type="text"
                            placeholder="Descripción (ej: 10 cajas de vino)"
                            value={formData.descripcion_pedido}
                            onChange={(e) => setFormData({ ...formData, descripcion_pedido: e.target.value })}
                            className="bg-amber-50/70 p-3 rounded-xl border border-amber-300 text-amber-950 placeholder-amber-800/60 font-medium focus:outline-none focus:border-amber-600"
                            required
                        />

                        <input
                            type="number"
                            step="0.01"
                            placeholder="Costo total (€)"
                            value={formData.costo}
                            onChange={(e) => setFormData({ ...formData, costo: e.target.value })}
                            className="bg-amber-50/70 p-3 rounded-xl border border-amber-300 text-amber-950 placeholder-amber-800/60 font-medium focus:outline-none focus:border-amber-600"
                            required
                        />

                        <button
                            type="submit"
                            className="bg-amber-800 hover:bg-amber-900 text-white font-bold py-3 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <FontAwesomeIcon icon={faPlus} />
                            Pedir a Proveedor
                        </button>
                    </form>
                </div>

                {/* Tabla de Historial */}
                <div className="bg-white p-6 rounded-2xl border border-amber-200 shadow-md">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                        <h2 className="text-xl font-bold text-amber-900 font-serif">
                            Historial de Compras y Suministros
                        </h2>

                        <div className="flex gap-3 w-full md:w-auto">
                            <div className="relative w-full md:w-64">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-amber-700 pointer-events-none">
                                    <FontAwesomeIcon icon={faSearch} />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Buscar proveedor o pedido..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="bg-amber-50/70 pl-9 pr-4 py-2 rounded-xl border border-amber-300 text-amber-950 text-sm focus:outline-none focus:border-amber-600 w-full placeholder-amber-800/60"
                                />
                            </div>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="bg-amber-50/70 px-4 py-2 rounded-xl border border-amber-300 text-amber-950 text-sm font-medium focus:outline-none focus:border-amber-600 cursor-pointer"
                            >
                                <option value="ALL">Todos los estados</option>
                                <option value="PENDIENTE">Pendientes</option>
                                <option value="RECIBIDO">Recibidos</option>
                            </select>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-amber-200 text-amber-900 text-sm">
                                    <th className="p-3 font-bold">ID</th>
                                    <th className="p-3 font-bold">Proveedor</th>
                                    <th className="p-3 font-bold">Descripción del Pedido</th>
                                    <th className="p-3 font-bold">Costo</th>
                                    <th className="p-3 font-bold">Estado</th>
                                    <th className="p-3 font-bold">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPurchases.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center p-8 text-amber-900/70 font-medium">
                                            No se encontraron registros de compras con este filtro.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredPurchases.map((p) => (
                                        <tr
                                            key={p.id}
                                            className="border-b border-amber-100 hover:bg-amber-50/50 transition-colors"
                                        >
                                            <td className="p-3 font-mono text-amber-900 font-semibold">#{p.id}</td>
                                            <td className="p-3 font-bold text-gray-900">{p.proveedor_nombre}</td>
                                            <td className="p-3 text-gray-700">{p.descripcion_pedido}</td>
                                            <td className="p-3 text-emerald-700 font-bold">{p.costo} €</td>
                                            <td className="p-3">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                                                        p.estado === 'recibido'
                                                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                                                    }`}
                                                >
                                                    {p.estado}
                                                </span>
                                            </td>
                                            <td className="p-3 flex items-center gap-2">
                                                {p.estado !== 'recibido' ? (
                                                    <button
                                                        onClick={() => handleMarkReceived(p.id)}
                                                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors shadow-sm flex items-center gap-1.5 cursor-pointer"
                                                    >
                                                        <FontAwesomeIcon icon={faCheck} />
                                                        Recibir
                                                    </button>
                                                ) : (
                                                    <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                                                        <FontAwesomeIcon icon={faCheck} /> Completado
                                                    </span>
                                                )}

                                                <button
                                                    onClick={() => handleDeletePurchase(p.id)}
                                                    className="bg-rose-50 hover:bg-rose-100 text-rose-700 hover:text-rose-800 text-xs font-bold px-3 py-1.5 rounded-xl transition-colors border border-rose-200 flex items-center gap-1.5 cursor-pointer"
                                                    title="Eliminar registro"
                                                >
                                                    <FontAwesomeIcon icon={faTrash} />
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
            </div>
        </div>
    );
};

export default SuppliersView;