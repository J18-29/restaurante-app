import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBellConcierge, faClock, faCheck } from '@fortawesome/free-solid-svg-icons';
import { getOrders, updateOrderStatus } from '../services/orderService';

/**
 * Vista operativa para el personal de sala (Camareros).
 * Sincroniza cada 3 segundos el estado de las comandas con cocina para recoger
 * los platos marcados como 'listo' y registrar su entrega ('servido').
 */
const WaiterView = () => {
    const [orders, setOrders] = useState([]);

    // Polling periódico para mantener sincronizada la sala con cocina en tiempo real
    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 3000);
        return () => clearInterval(interval);
    }, []);

    // Consulta las comandas activas al microservicio de comandas (ms-comandas :3004)
    const fetchOrders = async () => {
        try {
            const data = await getOrders();
            setOrders(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error al cargar pedidos para camareros:', error);
        }
    };

    // Actualiza el estado de la comanda a 'servido' una vez entregada en mesa
    const handleUpdateStatus = async (orderId, nuevoEstado) => {
        try {
            const ok = await updateOrderStatus(orderId, nuevoEstado);
            if (ok) {
                await fetchOrders();
            } else {
                alert('Error al actualizar el estado del pedido');
            }
        } catch (error) {
            console.error('Error de red al actualizar estado:', error);
        }
    };

    return (
        <div className="min-h-screen bg-[#fefae0] p-6 text-amber-950">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-amber-900 mb-1 flex items-center gap-3 font-serif">
                        <FontAwesomeIcon icon={faBellConcierge} className="text-amber-700" />
                        Panel de Control - Camareros
                    </h1>
                    <p className="text-amber-800 text-sm font-medium">
                        Gestión de entrega de platos y comandas listas para servir en mesa.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {orders.length === 0 ? (
                        <div className="col-span-full text-center py-16 text-amber-900 bg-white rounded-2xl border border-amber-200 shadow-md">
                            <FontAwesomeIcon icon={faCheck} className="text-3xl mb-3 text-emerald-600" />
                            <p className="text-lg font-semibold">No hay comandas activas en este momento.</p>
                        </div>
                    ) : (
                        orders.map((order) => {
                            const orderKey = order.orderId ?? order.id;
                            const estadoActual = order.estado ? order.estado.toLowerCase() : 'pendiente';
                            return (
                                // Resaltado visual cuando cocina marca el pedido como 'listo'
                                <div
                                    key={orderKey}
                                    className={`bg-white p-6 rounded-2xl border shadow-md flex flex-col justify-between ${
                                        estadoActual === 'listo'
                                            ? 'border-emerald-500 shadow-emerald-100 ring-2 ring-emerald-400/30'
                                            : 'border-amber-200'
                                    }`}
                                >
                                    <div>
                                        <div className="flex justify-between items-center mb-4 border-b border-amber-100 pb-3">
                                            <span className="text-lg font-bold text-amber-900 font-serif">
                                                Comanda #{orderKey}
                                            </span>
                                            <span className="bg-amber-100 px-3 py-1 rounded-xl text-xs font-bold text-amber-900 border border-amber-200 flex items-center gap-1.5">
                                                <FontAwesomeIcon icon={faClock} className="text-amber-700" />
                                                Mesa {order.table_id} {order.hora ? `(${order.hora})` : ''}
                                            </span>
                                        </div>

                                        <div className="mb-4">
                                            <span
                                                className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${
                                                    estadoActual === 'listo'
                                                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                                                        : estadoActual === 'servido'
                                                        ? 'bg-blue-100 text-blue-800 border border-blue-300'
                                                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                                                }`}
                                            >
                                                Estado: {estadoActual}
                                            </span>
                                        </div>

                                        {/* Desglose de platos y observaciones especiales */}
                                        <div className="space-y-2 mb-6 text-sm text-gray-700 border-t border-amber-100 pt-4">
                                            {order.items &&
                                                order.items.map((item, idx) => (
                                                    <div
                                                        key={item.id ?? idx}
                                                        className="flex flex-col mb-2 bg-amber-50/70 p-2.5 rounded-xl border border-amber-100"
                                                    >
                                                        <div className="flex justify-between font-bold text-gray-900">
                                                            <span>
                                                                {item.cantidad}x {item.nombre}
                                                            </span>
                                                        </div>
                                                        {item.observaciones && (
                                                            <span className="text-xs text-amber-900 italic mt-1 font-medium">
                                                                ⚠️ Obs: {item.observaciones}
                                                            </span>
                                                        )}
                                                    </div>
                                                ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-2 pt-4 border-t border-amber-100">
                                        {estadoActual !== 'servido' && (
                                            <button
                                                onClick={() => handleUpdateStatus(orderKey, 'servido')}
                                                className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-2.5 rounded-xl transition-colors text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                                            >
                                                <FontAwesomeIcon icon={faCheck} />
                                                Marcar como Servido
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default WaiterView;