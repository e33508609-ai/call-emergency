import React, { useState } from 'react';
import { UserPlus, CheckCircle, AlertCircle, Save, X } from 'lucide-react';
import { crearEmpleado } from '../../Api/ApiEmpleados'; // Ajusta la ruta

export default function FormularioEmpleado({ entityId, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    document: "",
    first_name: "",
    last_name: "",
    position: "",
    email: "",
    phone: "",
    password: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (status.message) setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await crearEmpleado(entityId, formData);
      setStatus({ 
        type: "success", 
        message: `¡Empleado "${response.first_name} ${response.last_name}" creado exitosamente!` 
      });
      
      setFormData({
        document: "", first_name: "", last_name: "", position: "", email: "", phone: "", password: "",
      });

      if (onSuccess) setTimeout(() => onSuccess(), 1500);

    } catch (error) {
      if (error.response && error.response.status === 403) {
        setStatus({ type: "error", message: "No tienes permisos para agregar empleados." });
      } else if (error.response && error.response.status === 422) {
        const detail = error.response.data.detail;
        const msg = Array.isArray(detail) ? detail[0].msg : "Datos inválidos";
        setStatus({ type: "error", message: `Error: ${msg}` });
      } else {
        setStatus({ type: "error", message: "Error al crear el empleado. Intenta de nuevo." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full sm:h-auto sm:max-w-3xl mx-auto bg-white sm:rounded-2xl p-5 sm:p-8 sm:shadow-md sm:border sm:border-gray-200 relative pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      
      {onCancel && (
        <button 
          onClick={onCancel} 
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-400 hover:text-red-600 bg-gray-50 p-2 rounded-full transition-colors z-10"
        >
          <X size={20} />
        </button>
      )}

      {/* Cabecera: sticky en móvil para que se mantenga al scrollear */}
      <div className="mb-6 sm:mb-8 sticky top-0 bg-white pt-1 pb-3 -mx-5 px-5 sm:static sm:mx-0 sm:px-0 sm:py-0 sm:bg-transparent z-[5] border-b border-gray-100 sm:border-0">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 pr-12 sm:pr-0">
          <UserPlus className="text-red-600 flex-shrink-0" size={26} />
          Registrar Nuevo Empleado
        </h2>
        <p className="text-gray-500 text-sm mt-1">Crea el acceso para un nuevo miembro de tu entidad.</p>
      </div>

      {status.message && (
        <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm border ${
          status.type === "success" ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-600 border-red-200"
        }`}>
          {status.type === "success" ? <CheckCircle size={20} className="flex-shrink-0" /> : <AlertCircle size={20} className="flex-shrink-0" />}
          <p className="font-medium">{status.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Documento de Identidad</label>
            <input type="text" name="document" required value={formData.document} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: 1020304050" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Teléfono</label>
            <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: 310 123 4567" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nombres</label>
            <input type="text" name="first_name" required value={formData.first_name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: Juan Carlos" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Apellidos</label>
            <input type="text" name="last_name" required value={formData.last_name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: Pérez Gómez" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Cargo / Posición</label>
            <input type="text" name="position" required value={formData.position} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: Conductor" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Correo Electrónico</label>
            <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="empleado@empresa.com" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Contraseña de Acceso</label>
            <input type="password" name="password" required value={formData.password} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="••••••••" />
            <p className="text-xs text-gray-500 mt-1">Esta será la contraseña inicial del empleado para ingresar al sistema.</p>
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit" disabled={loading}
            className="w-full flex items-center justify-center gap-2 text-white py-3.5 px-4 rounded-xl font-bold transition-all duration-200 disabled:opacity-50 shadow-md bg-slate-900 hover:bg-slate-800"
          >
            {loading ? "Creando Empleado..." : <><Save size={20} /> Guardar Empleado</>}
          </button>
        </div>
      </form>
    </div>
  );
}