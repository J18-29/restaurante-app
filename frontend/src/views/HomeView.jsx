import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHouse,
  faLock,
  faUtensils,
  faArrowRight,
  faCalendarDays,
  faClock,
  faStar,
  faShareNodes,
  faLocationDot,
} from '@fortawesome/free-solid-svg-icons';
import { getEvents } from '../services/api';

const HomeView = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      const data = await getEvents(true);
      setEvents(Array.isArray(data) ? data : []);
      setLoadingEvents(false);
    };
    fetchEvents();
  }, []);

  const handleStaffAccess = () => {
    const pin = prompt('Introduce la clave de acceso para empleados:');
    if (pin === '1234') {
      navigate('/cocina');
    } else if (pin !== null) {
      alert('Clave incorrecta. Acceso denegado.');
    }
  };

  // Extrae fecha legible ("26 nov 2026") desde fechaInicio (ISO) o fecha (YYYY-MM-DD)
  const formatFecha = (ev) => {
    const rawDate = ev.fechaInicio || ev.fecha_inicio || ev.fecha;
    if (!rawDate) return '';
    const datePart = String(rawDate).split('T')[0];
    const [year, month, day] = datePart.split('-');
    const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    if (!year || !month || !day) return datePart;
    return `${Number(day)} ${meses[Number(month) - 1]} ${year}`;
  };

  // Extrae hora ("21:00") desde fechaInicio (ISO) o hora ("21:00")
  const formatHora = (ev) => {
    if (ev.hora) return ev.hora;
    const rawDate = ev.fechaInicio || ev.fecha_inicio;
    if (!rawDate || !String(rawDate).includes('T')) return '';
    return String(rawDate).split('T')[1].slice(0, 5);
  };

  const getPrecioTexto = (ev) => {
    const precio = Number(ev.precioEntrada ?? ev.precio_entrada ?? 0);
    return precio > 0 ? `Entrada: ${precio.toFixed(2)} €` : 'Entrada libre hasta completar aforo';
  };

  return (
    <div className="min-h-screen bg-[#fefae0] text-amber-950 flex flex-col justify-between selection:bg-amber-200">
      {/* Cabecera */}
      <header className="w-full bg-[#fefae0] px-6 py-5 flex justify-between items-center max-w-7xl mx-auto border-b border-amber-200/60">
        <h2 className="text-lg font-bold text-amber-900 flex items-center gap-2 font-serif">
          <FontAwesomeIcon icon={faHouse} className="text-amber-700" />
          La Casa de la Abuela
        </h2>
        <button
          onClick={handleStaffAccess}
          className="bg-white hover:bg-amber-100 text-amber-900 px-4 py-2 rounded-xl text-xs font-bold transition-all border border-amber-300 shadow-sm flex items-center gap-2 cursor-pointer"
        >
          <FontAwesomeIcon icon={faLock} className="text-amber-700" />
          Acceso Personal
        </button>
      </header>

      {/* Contenido Principal */}
      <main className="flex-1 flex flex-col items-center px-6 py-12 space-y-20">
        {/* Hero */}
        <section className="max-w-3xl text-center space-y-6 pt-4">
          <span className="bg-amber-200/80 text-amber-900 text-xs font-bold px-4 py-1.5 rounded-full border border-amber-300 uppercase tracking-widest shadow-sm">
            Restaurante Tradicional & Suministros
          </span>

          <h1 className="text-5xl md:text-7xl font-serif font-black tracking-tight text-amber-950">
            El sabor de siempre, <span className="text-amber-700">en tu mesa.</span>
          </h1>

          <p className="text-amber-900/80 text-lg md:text-xl max-w-xl mx-auto font-medium leading-relaxed">
            Disfruta de nuestra cocina casera o gestiona las comandas y proveedores en tiempo real desde un único sistema integrado.
          </p>

          <div className="pt-4 flex justify-center">
            <Link
              to="/carta"
              className="bg-amber-800 hover:bg-amber-900 text-white font-bold px-8 py-4 rounded-2xl text-base md:text-lg shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center gap-3 cursor-pointer"
            >
              <FontAwesomeIcon icon={faUtensils} />
              Ver Carta y Pedir a Mesa
              <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
            </Link>
          </div>
        </section>

        {/* Calendario de Próximos Eventos (ms-eventos :3006) */}
        <section className="w-full max-w-5xl">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700 flex items-center justify-center gap-2">
              <FontAwesomeIcon icon={faCalendarDays} />
              Agenda Cultural y Gastronómica
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-black text-amber-950 mt-1">
              Próximos Eventos en Casa
            </h2>
          </div>

          {loadingEvents ? (
            <p className="text-center text-amber-800/70 font-medium">Cargando calendario de eventos...</p>
          ) : events.length === 0 ? (
            <div className="bg-white/70 border border-amber-200 rounded-2xl p-8 text-center text-amber-900/80">
              No hay eventos programados próximamente. ¡Vuelve pronto para descubrir nuevas veladas!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((ev) => {
                const horaTexto = formatHora(ev);
                const esDestacado = Boolean(ev.destacado || ev.publicado);

                return (
                  <div
                    key={ev.id}
                    className={`rounded-2xl p-6 border transition-all shadow-sm flex flex-col justify-between ${
                      ev.destacado
                        ? 'bg-amber-100/90 border-amber-400 shadow-md'
                        : 'bg-white/80 border-amber-200 hover:border-amber-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-amber-900 bg-amber-200/80 px-3 py-1 rounded-full">
                          <FontAwesomeIcon icon={faCalendarDays} className="text-amber-700" />
                          <span>{formatFecha(ev)}</span>
                          {horaTexto && (
                            <>
                              <span>•</span>
                              <FontAwesomeIcon icon={faClock} className="text-amber-700" />
                              <span>{horaTexto} h</span>
                            </>
                          )}
                        </div>

                        {esDestacado && (
                          <span className="text-xs font-bold bg-amber-800 text-white px-2.5 py-1 rounded-full flex items-center gap-1">
                            <FontAwesomeIcon icon={faStar} className="text-amber-300 text-[10px]" />
                            {ev.destacado ? 'Destacado' : 'Publicado'}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-serif font-bold text-amber-950 mb-2">
                        {ev.titulo}
                      </h3>

                      <p className="text-sm text-amber-900/80 leading-relaxed">
                        {ev.descripcion}
                      </p>

                      {ev.ubicacion && (
                        <p className="mt-2 text-xs font-semibold text-amber-800/90 flex items-center gap-1.5">
                          <FontAwesomeIcon icon={faLocationDot} className="text-amber-700" />
                          {ev.ubicacion}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-amber-200/80 flex justify-between items-center">
                      <span className="text-xs font-semibold text-amber-800">
                        {getPrecioTexto(ev)}
                      </span>
                      <Link
                        to="/carta"
                        className="text-xs font-bold text-amber-900 hover:text-amber-700 flex items-center gap-1"
                      >
                        Ir a la carta
                        <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Pie de página con Redes Sociales */}
      <footer className="bg-amber-100/60 border-t border-amber-200/80 px-6 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-serif font-bold text-amber-950 flex items-center justify-center md:justify-start gap-2">
              <FontAwesomeIcon icon={faHouse} className="text-amber-700" />
              La Casa de la Abuela
            </p>
            <p className="text-xs text-amber-800/80 mt-1">
              Síguenos en nuestras redes sociales para enterarte de menús especiales y novedades.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-xs font-bold text-amber-800 mr-1 hidden sm:inline-flex items-center gap-1">
              <FontAwesomeIcon icon={faShareNodes} />
              Redes:
            </span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="bg-white hover:bg-amber-800 text-amber-900 hover:text-white border border-amber-300 px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-sm"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="bg-white hover:bg-amber-800 text-amber-900 hover:text-white border border-amber-300 px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-sm"
            >
              Facebook
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="bg-white hover:bg-amber-800 text-amber-900 hover:text-white border border-amber-300 px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-sm"
            >
              TikTok
            </a>
            <a
              href="https://wa.me/34600000000"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition shadow-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-6 pt-4 border-t border-amber-200/60 text-center text-xs text-amber-800/70 font-medium">
          Proyecto DAW — La Casa de la Abuela © 2026
        </div>
      </footer>
    </div>
  );
};

export default HomeView;