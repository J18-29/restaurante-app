import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUtensils, faCartShopping, faPlus, faMinus, faTrash, faArrowLeft, faCheck } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { getProducts } from '../services/productService';
import { createOrder } from '../services/orderService';

const MenuView = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Consumimos el contexto global
    const {
        cart,
        selectedTable,
        setSelectedTable,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        handleQuantityChange,
        handleObservationChange,
        clearCart,
        totalCart,
        totalItemsCount,
        admitePersonalizacion
    } = useCart();

    useEffect(() => {
        loadMenuData();
    }, []);

    const loadMenuData = async () => {
        const data = await getProducts();
        const safeProducts = Array.isArray(data) ? data : [];
        setProducts(safeProducts);

        // Extraer categorías únicas de los productos
        const uniqueCategories = [...new Set(safeProducts.map(p => p.category_name || p.category_id).filter(Boolean))];
        setCategories(uniqueCategories);
    };

    // Filtrar productos según la categoría seleccionada
    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter(p => (p.category_name || p.category_id) == selectedCategory);

    // Enviar pedido a cocina (ms-comandas :3004)
    const handleSendOrder = async () => {
        if (cart.length === 0) {
            alert('El carrito está vacío.');
            return;
        }

        const orderData = {
            table_id: Number(selectedTable),
            items: cart.map(item => ({
                product_id: item.id,
                cantidad: item.cantidad,
                observaciones: item.observaciones || ''
            }))
        };

        try {
            await createOrder(orderData);
            alert('¡Comanda enviada a cocina con éxito!');
            clearCart();
            setIsCartOpen(false);
        } catch (error) {
            console.error('Error al enviar el pedido:', error);
            alert('Error al enviar la comanda a cocina.');
        }
    };

    return (
        <div className="min-h-screen bg-[#fefae0] p-6 text-amber-950 pb-24">
            <div className="max-w-7xl mx-auto">
                {/* Cabecera de la Carta */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-white p-6 rounded-2xl border border-amber-200 shadow-md">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <FontAwesomeIcon icon={faUtensils} className="text-amber-700 text-2xl" />
                            <h1 className="text-3xl font-bold text-amber-900 font-serif">Carta Digital</h1>
                        </div>
                        <p className="text-amber-800 text-sm font-medium">Selecciona tus platos y envíalos directamente a cocina.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            to="/"
                            className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-4 py-2.5 rounded-xl font-bold text-sm transition-colors border border-amber-300 flex items-center gap-2"
                        >
                            <FontAwesomeIcon icon={faArrowLeft} />
                            Volver al Inicio
                        </Link>

                        {/* Selector de Mesa */}
                        <div className="flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-xl border border-amber-300">
                            <span className="text-xs font-bold text-amber-900 uppercase">Mesa:</span>
                            <select
                                value={selectedTable}
                                onChange={(e) => setSelectedTable(e.target.value)}
                                className="bg-transparent font-bold text-amber-950 focus:outline-none cursor-pointer"
                            >
                                {[1, 2, 3, 4, 5, 6].map(num => (
                                    <option key={num} value={num}>Mesa {num}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Categorías de Filtro */}
                <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                            selectedCategory === 'all'
                                ? 'bg-amber-800 text-white shadow-md'
                                : 'bg-white text-amber-900 border border-amber-200 hover:bg-amber-100'
                        }`}
                    >
                        Todos los platos
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                                selectedCategory === cat
                                    ? 'bg-amber-800 text-white shadow-md'
                                    : 'bg-white text-amber-900 border border-amber-200 hover:bg-amber-100'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Listado de Productos */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="bg-white p-6 rounded-2xl border border-amber-200 shadow-md flex flex-col justify-between hover:shadow-lg transition-shadow">
                            <div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-bold text-amber-950 font-serif">{product.nombre}</h3>
                                    <span className="bg-amber-100 text-amber-900 font-black px-3 py-1 rounded-xl text-sm border border-amber-200">
                                        {Number(product.precio).toFixed(2)} €
                                    </span>
                                </div>
                                <p className="text-gray-700 text-sm mb-6 leading-relaxed">{product.descripcion}</p>
                            </div>

                            <button
                                onClick={() => addToCart(product)}
                                className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3 rounded-xl transition-colors text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <FontAwesomeIcon icon={faPlus} />
                                Añadir al pedido
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Botón Flotante del Carrito */}
            <div className="fixed bottom-6 right-6 z-50">
                <button
                    onClick={() => setIsCartOpen(true)}
                    className="bg-amber-900 hover:bg-amber-950 text-white font-bold px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 transition-transform hover:scale-105 cursor-pointer border-2 border-amber-300"
                >
                    <FontAwesomeIcon icon={faCartShopping} className="text-xl" />
                    <span>Ver Pedido</span>
                    <span className="bg-amber-200 text-amber-950 px-2.5 py-0.5 rounded-full text-xs font-black">
                        {totalItemsCount}
                    </span>
                </button>
            </div>

            {/* Modal / Panel Lateral del Carrito */}
            {isCartOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex justify-end backdrop-blur-xs">
                    <div className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between shadow-2xl border-l border-amber-200 animate-in slide-in-from-right duration-300">
                        <div>
                            <div className="flex justify-between items-center mb-6 border-b border-amber-100 pb-4">
                                <h2 className="text-2xl font-bold text-amber-900 font-serif flex items-center gap-2">
                                    <FontAwesomeIcon icon={faCartShopping} className="text-amber-700" />
                                    Tu Comanda (Mesa {selectedTable})
                                </h2>
                                <button
                                    onClick={() => setIsCartOpen(false)}
                                    className="text-amber-900 hover:text-amber-950 font-bold text-xl cursor-pointer"
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-2">
                                {cart.length === 0 ? (
                                    <p className="text-center py-12 text-amber-900/70 font-medium">No has añadido ningún plato todavía.</p>
                                ) : (
                                    cart.map(item => (
                                        <div key={item.id} className="bg-amber-50/70 p-4 rounded-xl border border-amber-200 flex flex-col gap-3">
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <h4 className="font-bold text-amber-950">{item.nombre}</h4>
                                                    <span className="text-xs text-amber-800 font-semibold">{Number(item.precio).toFixed(2)} € / ud</span>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-rose-600 hover:text-rose-800 p-1 cursor-pointer"
                                                >
                                                    <FontAwesomeIcon icon={faTrash} />
                                                </button>
                                            </div>

                                            {/* Controles de cantidad */}
                                            <div className="flex justify-between items-center">
                                                <div className="flex items-center gap-3 bg-white px-3 py-1 rounded-lg border border-amber-300">
                                                    <button onClick={() => handleQuantityChange(item.id, -1)} className="text-amber-900 font-bold cursor-pointer">
                                                        <FontAwesomeIcon icon={faMinus} size="xs" />
                                                    </button>
                                                    <span className="font-bold text-amber-950 text-sm">{item.cantidad}</span>
                                                    <button onClick={() => handleQuantityChange(item.id, 1)} className="text-amber-900 font-bold cursor-pointer">
                                                        <FontAwesomeIcon icon={faPlus} size="xs" />
                                                    </button>
                                                </div>
                                                <span className="font-black text-amber-900">
                                                    {(item.precio * item.cantidad).toFixed(2)} €
                                                </span>
                                            </div>

                                            {/* Observaciones si admite personalización */}
                                            {admitePersonalizacion(item.category_name || item.category_id) && (
                                                <input
                                                    type="text"
                                                    placeholder="Ej: Sin cebolla, poco hecho..."
                                                    value={item.observaciones || ''}
                                                    onChange={(e) => handleObservationChange(item.id, e.target.value)}
                                                    className="bg-white text-xs p-2 rounded-lg border border-amber-300 text-amber-950 focus:outline-none focus:border-amber-600"
                                                />
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Footer del Carrito */}
                        <div className="border-t border-amber-100 pt-4 mt-4">
                            <div className="flex justify-between items-center mb-4">
                                <span className="font-bold text-amber-900 text-lg">Total estimado:</span>
                                <span className="text-2xl font-black text-emerald-700">{totalCart.toFixed(2)} €</span>
                            </div>

                            <button
                                onClick={handleSendOrder}
                                disabled={cart.length === 0}
                                className={`w-full py-3.5 rounded-xl font-bold text-white shadow-md flex items-center justify-center gap-2 transition-colors ${
                                    cart.length === 0
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-amber-800 hover:bg-amber-900 cursor-pointer'
                                }`}
                            >
                                <FontAwesomeIcon icon={faCheck} />
                                Enviar Pedido a Cocina
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MenuView;