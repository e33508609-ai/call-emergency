import React, { useState } from 'react';
import { Building2, UserPlus, CheckCircle, AlertCircle, Save } from 'lucide-react';
import { crearEntidad } from '../../Api/ApiEntidades'; // Ajusta la ruta según tu estructura

export default function FormularioEntidad({ onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    code: "",
    nit: "",
    name: "",
    phone: "",
    city: "",
    address: "",
    admin_document: "",
    admin_first_name: "",
    admin_last_name: "",
    admin_email: "",
    admin_phone: "",
    admin_position: "admin", // Este campo es fijo según la API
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
      const response = await crearEntidad(formData);
      setStatus({ 
        type: "success", 
        message: `¡Entidad "${response.name}" creada exitosamente con su administrador!` 
      });
      
      setFormData({
        code: "", nit: "", name: "", phone: "", city: "", address: "",
        admin_document: "", admin_first_name: "", admin_last_name: "", admin_email: "", admin_phone: "", admin_position: "admin",
      });

      if (onSuccess) setTimeout(() => onSuccess(), 1500);

    } catch (error) {
      if (error.response && error.response.status === 403) {
        setStatus({ type: "error", message: "No tienes permisos. Solo el usuario ROOT puede crear entidades." });
      } else if (error.response && error.response.status === 422) {
        const detail = error.response.data.detail;
        const msg = Array.isArray(detail) ? detail[0].msg : "Datos inválidos";
        setStatus({ type: "error", message: `Error: ${msg}` });
      } else {
        setStatus({ type: "error", message: "Error al crear la entidad. Intenta de nuevo." });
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
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      )}

      {/* Cabecera: sticky en móvil para que se mantenga al scrollear */}
      <div className="mb-6 sm:mb-8 sticky top-0 bg-white pt-1 pb-3 -mx-5 px-5 sm:static sm:mx-0 sm:px-0 sm:py-0 sm:bg-transparent z-[5] border-b border-gray-100 sm:border-0">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 pr-12 sm:pr-0">
          <Building2 className="text-red-600 flex-shrink-0" size={26} />
          Registrar Nueva Entidad
        </h2>
        <p className="text-gray-500 text-sm mt-1">Crea una empresa y su usuario administrador.</p>
      </div>

      {status.message && (
        <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm border ${
          status.type === "success" ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-600 border-red-200"
        }`}>
          {status.type === "success" ? <CheckCircle size={20} className="flex-shrink-0" /> : <AlertCircle size={20} className="flex-shrink-0" />}
          <p className="font-medium">{status.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* SECCIÓN 1: DATOS DE LA ENTIDAD */}
        <div>
          <h3 className="text-lg font-semibold text-slate-800 border-b border-gray-200 pb-2 mb-4">Datos de la Empresa</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Código Interno</label>
              <input type="text" name="code" required value={formData.code} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: EMP-001" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">NIT</label>
              <input type="text" name="nit" required value={formData.nit} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: 900.123.456-7" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Nombre de la Empresa</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: Transportes El Sol S.A.S." />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Teléfono</label>
              <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: 601 123 4567" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Ciudad</label>
              <input type="text" name="city" required value={formData.city} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: Bogotá" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Dirección</label>
              <input type="text" name="address" required value={formData.address} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: Calle 123 # 45 - 67" />
            </div>
          </div>
        </div>

        {/* SECCIÓN 2: DATOS DEL ADMINISTRADOR */}
        <div>
          <h3 className="text-lg font-semibold text-slate-800 border-b border-gray-200 pb-2 mb-4 flex items-center gap-2">
            <UserPlus size={20} className="text-slate-500" /> Datos del Administrador
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Documento de Identidad</label>
              <input type="text" name="admin_document" required value={formData.admin_document} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: 1020304050" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Teléfono del Admin</label>
              <input type="tel" name="admin_phone" required value={formData.admin_phone} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: 310 123 4567" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Nombres</label>
              <input type="text" name="admin_first_name" required value={formData.admin_first_name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: Juan Carlos" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Apellidos</label>
              <input type="text" name="admin_last_name" required value={formData.admin_last_name} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="Ej: Pérez Gómez" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Correo Electrónico</label>
              <input type="email" name="admin_email" required value={formData.admin_email} onChange={handleChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:outline-none text-base sm:text-sm" placeholder="admin@empresa.com" />
            </div>
            {/* El campo admin_position está fijo por defecto en "admin" */}
          </div>
        </div>

        <div className="pt-4">
          <button 
            type="submit" disabled={loading}
            className="w-full flex items-center justify-center gap-2 text-white py-3.5 px-4 rounded-xl font-bold transition-all duration-200 disabled:opacity-50 shadow-md bg-slate-900 hover:bg-slate-800"
          >
            {loading ? "Registrando Empresa..." : <><Save size={20} /> Registrar Entidad y Administrador</>}
          </button>
        </div>
      </form>
    </div>
  );
}