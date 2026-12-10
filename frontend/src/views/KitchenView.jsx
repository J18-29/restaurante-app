import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils, faClock, faCheck } from '@fortawesome/free-solid-svg-icons';
import { getOrders, updateOrderStatus } from '../services/orderService';

const KitchenView = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const data = await getOrders();
      const pendingOrders = Array.isArray(data)
        ? data.filter((o) => o.estado && o.estado.toLowerCase() === 'pendiente')
        : [];
      setOrders(pendingOrders);
    } catch (error) {
      console.error('Error al cargar pedidos en cocina:', error);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMarkReady = async (orderId) => {
    try {
      const ok = await updateOrderStatus(orderId, 'listo');
      if (ok) {
        await fetchOrders();
      } else {
        alert('Error al actualizar el estado del plato');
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
            <FontAwesomeIcon icon={faUtensils} className="text-amber-700" />
            Panel de Control - Cocina
          </h1>
          <p className="text-amber-800 text-sm font-medium">
            Comandas activas pendientes de preparación en cocina.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.length === 0 ? (
            <div className="col-span-full text-center py-16 text-amber-900 bg-white rounded-2xl border border-amber-200 shadow-md">
              <FontAwesomeIcon icon={faCheck} className="text-3xl mb-3 text-emerald-600" />
              <p className="text-lg font-semibold">
                ¡Todo al día! No hay comandas pendientes en cocina.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.orderId ?? order.id}
                className="bg-white p-6 rounded-2xl border border-amber-200 shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-4 border-b border-amber-100 pb-3">
                    <span className="text-lg font-bold text-amber-900 font-serif">
                      Comanda #{order.orderId ?? order.id}
                    </span>
                    <span className="bg-amber-100 px-3 py-1 rounded-xl text-xs font-bold text-amber-900 border border-amber-200 flex items-center gap-1.5">
                      <FontAwesomeIcon icon={faClock} className="text-amber-700" />
                      Mesa {order.table_id} {order.hora ? `(${order.hora})` : ''}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6 text-sm text-gray-700">
                    {order.items &&
                      order.items.map((item, idx) => (
                        <div
                          key={item.id ?? idx}
                          className="flex flex-col bg-amber-50/70 p-3 rounded-xl border border-amber-100"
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

                <button
                  onClick={() => handleMarkReady(order.orderId ?? order.id)}
                  className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3 rounded-xl transition-colors text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faCheck} />
                  Marcar como Listo
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default KitchenView;