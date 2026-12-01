import React, { useState } from 'react';
import { Users, LogOut, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FormularioEmpleado from '../../componentes/Formularios/FormularioEmpleado';
import ListaUsuarios from '../../componentes/Tablas/ListaUsuarios';

export default function AdminPanel() {
  const navigate = useNavigate();
  const [mostrarModalEmpleado, setMostrarModalEmpleado] = useState(false);

  const token = localStorage.getItem("token");
  let perfil = null;
  try { perfil = JSON.parse(atob(token.split('.')[1])); } catch (error) {}

  const entityId = perfil?.entity_id || perfil?.user_data?.entity_id; 

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Cabecera Admin */}
        <div className="bg-slate-900 rounded-2xl p-8 flex flex-col sm:flex-row items-center sm:justify-between gap-6 text-white shadow-lg">
          <div className="flex items-center gap-6">
            <div className="bg-white/10 p-4 rounded-full">
              <Users size={40} className="text-blue-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Panel de mi Entidad</h1>
              <p className="text-slate-300 mt-1">Gestión de empleados</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg shadow-sm hover:bg-red-500 transition-colors">
            <LogOut size={18} /> Cerrar Sesión
          </button>
        </div>

        {/* Acciones del admin */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center">
          <UserPlus size={48} className="mx-auto text-slate-300 mb-4" />
          <h2 className="text-xl font-bold text-slate-800">Gestión de Empleados</h2>
          <p className="text-gray-500 mt-2 mb-6">Agrega nuevos miembros a tu entidad y gestiona sus accesos.</p>
          
          <button 
            onClick={() => setMostrarModalEmpleado(true)}
            className="flex items-center gap-2 mx-auto bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all"
          >
            <UserPlus size={20} /> Agregar Nuevo Empleado
          </button>
        </div>

        {/* Lista de usuarios de la entidad */}
        <ListaUsuarios entityId={entityId} /> 

      </div>

      {/* =========================================
          MODAL EMPLEADO (Bottom Sheet en móvil)
          ========================================= */}
      {mostrarModalEmpleado && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-overlay">
          <div className="relative w-full sm:w-full sm:max-w-3xl h-[100dvh] sm:h-auto sm:max-h-[90vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl animate-slide-up">
            <FormularioEmpleado 
              entityId={entityId}
              onSuccess={() => { setMostrarModalEmpleado(false); alert("Empleado creado."); }} 
              onCancel={() => setMostrarModalEmpleado(false)}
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

        /* Overlay: fade sincronizado con el slide */
        @keyframes overlayIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-overlay {
          animation: overlayIn 0.35s ease-out forwards;
        }

        /* Bottom sheet: sube de abajo hacia arriba */
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          will-change: transform;
        }

        /* En desktop el slide es más sutil */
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