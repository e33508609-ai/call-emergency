import React, { useState } from 'react';
import { Shield, PlusCircle, LogOut, Building2, ShieldCheck, Contact } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FormularioEntidad from '../../componentes/Formularios/FormularioEntidad';
import ListaEntidades from '../../componentes/Tablas/ListaEntidades';
import ListaUsuarios from '../../componentes/Tablas/ListaUsuarios';
import ListaContactos from '../../componentes/Tablas/ListaContactos';

export default function RootPanel() {
  const navigate = useNavigate();
  const [mostrarModalEntidad, setMostrarModalEntidad] = useState(false);
  const [pestañaActiva, setPestañaActiva] = useState('entidades');

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Cabecera Root */}
        <div className="bg-slate-900 rounded-2xl p-8 flex flex-col sm:flex-row items-center sm:justify-between gap-6 text-white shadow-lg">
          <div className="flex items-center gap-6">
            <div className="bg-white/10 p-4 rounded-full">
              <Shield size={40} className="text-red-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Super Administrador (ROOT)</h1>
              <p className="text-slate-300 mt-1">Gestión global del sistema</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg shadow-sm hover:bg-red-500 transition-colors">
            <LogOut size={18} /> Cerrar Sesión
          </button>
        </div>

        {/* PESTAÑAS */}
        <div className="flex border-b border-gray-200 overflow-x-auto">
          <button
            onClick={() => setPestañaActiva('entidades')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-bold transition-all duration-300 border-b-2 whitespace-nowrap ${
              pestañaActiva === 'entidades' ? 'border-red-600 text-red-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Building2 size={18} />
            Entidades
          </button>
          
          <button
            onClick={() => setPestañaActiva('administradores')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-bold transition-all duration-300 border-b-2 whitespace-nowrap ${
              pestañaActiva === 'administradores' ? 'border-red-600 text-red-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <ShieldCheck size={18} />
            Administradores
          </button>

          <button
            onClick={() => setPestañaActiva('contactos')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-bold transition-all duration-300 border-b-2 whitespace-nowrap ${
              pestañaActiva === 'contactos' ? 'border-red-600 text-red-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Contact size={18} />
            Contactos
          </button>
        </div>

        {/* CONTENIDO SEGÚN LA PESTAÑA */}
        <div className="animate-fade-in">
          
          {pestañaActiva === 'entidades' && (
            <div className="space-y-6">
              <div className="flex justify-center">
                <button 
                  onClick={() => setMostrarModalEntidad(true)}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <PlusCircle size={22} /> Crear Nueva Entidad
                </button>
              </div>
              <ListaEntidades />
            </div>
          )}

          {pestañaActiva === 'administradores' && (
            <div className="space-y-6">
              <ListaUsuarios entityId={null} soloAdministradores={true} />
            </div>
          )}

          {pestañaActiva === 'contactos' && (
            <div className="space-y-6">
              <ListaContactos />
            </div>
          )}

        </div>

      </div>

      {/* MODAL ENTIDAD */}
      {mostrarModalEntidad && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-overlay">
          <div className="relative w-full sm:w-full sm:max-w-3xl h-[100dvh] sm:h-auto sm:max-h-[90vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl animate-slide-up">
            <FormularioEntidad 
              onSuccess={() => { setMostrarModalEntidad(false); window.location.reload(); }} 
              onCancel={() => setMostrarModalEntidad(false)}
            />
          </div>
        </div>
      )}

      {/* Animaciones */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out forwards;
        }
        @keyframes overlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-overlay {
          animation: overlayIn 0.35s ease-out forwards;
        }
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          will-change: transform;
        }
        @media (min-width: 640px) {
          @keyframes slideUpDesktop {
            from { transform: translateY(24px) scale(0.98); opacity: 0; }
            to { transform: translateY(0) scale(1); opacity: 1; }
          }
          .animate-slide-up {
            animation: slideUpDesktop 0.3s ease-out forwards;
          }
        }
      `}</style>
    </div>
  );
}