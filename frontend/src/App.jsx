import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import AdminView from './views/AdminView';
import HomeView from './views/HomeView';
import MenuView from './views/MenuView';
import KitchenView from './views/KitchenView';
import WaiterView from './views/WaiterView';
import SuppliersView from './views/SuppliersView';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/admin" element={<AdminView />} />
            <Route path="/carta" element={<MenuView />} />
            <Route path="/cocina" element={<KitchenView />} />
            <Route path="/camarero" element={<WaiterView />} />
            <Route path="/proveedores" element={<SuppliersView />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;