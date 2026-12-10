import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [selectedTable, setSelectedTable] = useState(1);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Función segura que convierte a string antes de aplicar toLowerCase()
    const admitePersonalizacion = (categoria) => {
        if (categoria === undefined || categoria === null) return false;
        const cat = String(categoria).toLowerCase();
        return !cat.includes('postre') && !cat.includes('bebida') && !cat.includes('bodega');
    };

    // Añadir al carrito
    const addToCart = (product) => {
        setCart(prevCart => {
            const existing = prevCart.find(item => item.id === product.id);
            if (existing) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, cantidad: item.cantidad + 1 } : item
                );
            }
            return [...prevCart, { ...product, cantidad: 1, observaciones: '' }];
        });
    };

    // Eliminar del carrito
    const removeFromCart = (id) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };

    // Cambiar cantidad (+1 o -1)
    const handleQuantityChange = (id, delta) => {
        setCart(prevCart => prevCart.map(item => {
            if (item.id === id) {
                const newQty = item.cantidad + delta;
                return newQty > 0 ? { ...item, cantidad: newQty } : item;
            }
            return item;
        }));
    };

    // Actualizar observaciones de un plato
    const handleObservationChange = (id, text) => {
        setCart(prevCart => prevCart.map(item => 
            item.id === id ? { ...item, observaciones: text } : item
        ));
    };

    // Vaciar carrito
    const clearCart = () => setCart([]);

    // Cálculo del total
    const totalCart = cart.reduce((sum, item) => sum + (parseFloat(item.precio) * item.cantidad), 0);
    const totalItemsCount = cart.reduce((acc, item) => acc + item.cantidad, 0);

    return (
        <CartContext.Provider value={{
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
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);