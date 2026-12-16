import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faHouse,
    faLock,
    faArrowLeft,
    faUtensils,
    faBellConcierge,
    faTruckFast,
    faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Ocultar navbar global en la landing page principal
    if (location.pathname === '/') {
        return null;
    }

    const isClientView = location.pathname === '/carta';

    // Control de seguridad mediante PIN para acceso exclusivo de empleados
    const handleStaffAccess = () => {
        const pin = prompt('Introduce la clave de acceso para empleados:');
        if (pin === '1234') {
            navigate('/cocina');
        } else if (pin !== null) {
            alert('Clave incorrecta. Acceso denegado.');
        }
    };

    return (
        <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex flex-wrap justify-between items-center shadow-md">
            <div className="flex items-center gap-3">
                <h1 className="text-xl font-black text-amber-400 tracking-wider flex items-center gap-2">
                    <FontAwesomeIcon icon={faHouse} className="text-amber-500" />
                    La Casa de la Abuela
                </h1>
                {isClientView && (
                    <span className="bg-amber-500/10 text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/20 hidden md:inline">
                        Zona de Clientes (Mesa en curso)
                    </span>
                )}
            </div>

            <div className="flex gap-2 flex-wrap items-center">
                {isClientView ? (
                    // Navegación restringida para la vista de comensales
                    <div className="flex items-center gap-3">
                        <Link
                            to="/"
                            className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl text-xs font-bold transition-all border border-slate-700 flex items-center gap-2"
                        >
                            <FontAwesomeIcon icon={faArrowLeft} />
                            Volver al Inicio
                        </Link>
                        <button
                            type="button"
                            onClick={handleStaffAccess}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white px-3 py-2 rounded-xl text-xs font-bold transition-all border border-slate-700 cursor-pointer shadow-sm flex items-center gap-2"
                        >
                            <FontAwesomeIcon icon={faLock} className="text-amber-400" />
                            Acceso Personal
                        </button>
                    </div>
                ) : (
                    // Barra de herramientas interna para cocina, sala, proveedores y administración
                    <div className="flex gap-2 flex-wrap items-center">
                        <Link
                            to="/carta"
                            className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl text-xs font-bold transition-all mr-2 border border-slate-700 flex items-center gap-2"
                        >
                            <FontAwesomeIcon icon={faArrowLeft} />
                            Volver a la Carta
                        </Link>

                        <span className="text-slate-700 font-bold hidden md:inline">|</span>

                        <Link
                            to="/cocina"
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                                location.pathname === '/cocina'
                                    ? 'bg-amber-500 text-slate-950 shadow-lg'
                                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                            }`}
                        >
                            <FontAwesomeIcon icon={faUtensils} />
                            Cocina
                        </Link>

                        <Link
                            to="/camarero"
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                                location.pathname === '/camarero'
                                    ? 'bg-amber-500 text-slate-950 shadow-lg'
                                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                            }`}
                        >
                            <FontAwesomeIcon icon={faBellConcierge} />
                            Camareros
                        </Link>

                        <Link
                            to="/proveedores"
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                                location.pathname === '/proveedores'
                                    ? 'bg-amber-500 text-slate-950 shadow-lg'
                                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                            }`}
                        >
                            <FontAwesomeIcon icon={faTruckFast} />
                            Proveedores (ERP)
                        </Link>

                        <Link
                            to="/admin"
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                                location.pathname === '/admin'
                                    ? 'bg-amber-500 text-slate-950 shadow-lg'
                                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                            }`}
                        >
                            <FontAwesomeIcon icon={faShieldHalved} />
                            Administración
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;