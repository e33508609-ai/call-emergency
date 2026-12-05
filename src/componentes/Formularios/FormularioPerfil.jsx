import React, { useState, useEffect } from 'react';
import { Save, User, Heart, Phone, Mail, CheckCircle, AlertCircle, X } from 'lucide-react';
import { actualizarContacto } from '../../Api/ApiContacts';

export default function FormularioPerfil({ perfilActual, onSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    last_name: "",
    email: "",
    blood_type: "",
    emergency_contact: "",
    emergency_phone: "",
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (perfilActual) {
      setFormData({
        name: perfilActual.name || "",
        last_name: perfilActual.last_name || "",
        email: perfilActual.email || "",
        blood_type: perfilActual.blood_type || "",
        emergency_contact: perfilActual.emergency_contact || "",
        emergency_phone: perfilActual.emergency_phone || "",
      });
    }
  }, [perfilActual]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Convertimos a mayúsculas excepto el email que debe ir en minúsculas
    let finalValue = value;
    if (name !== "email") {
      finalValue = value.toUpperCase();
    }
    
    setFormData({ ...formData, [name]: finalValue });
    if (status.message) setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      await actualizarContacto(formData);
      setStatus({ type: "success", message: "¡Información actualizada correctamente!" });
      if (onSuccess) setTimeout(() => onSuccess(), 1000);
    } catch (error) {
      if (error.response && error.response.status === 422) {
        const detail = error.response.data.detail;
        const msg = Array.isArray(detail) ? detail[0].msg : "Datos inválidos";
        setStatus({ type: "error", message: `Error: ${msg}` });
      } else {
        setStatus({ type: "error", message: "Error al actualizar. Intenta de nuevo." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl p-6 sm:p-8 relative">
      {onCancel && (
        <button onClick={onCancel} className="absolute top-4 right-4 text-gray-400 hover:text-red-600 bg-gray-50 p-2 rounded-full transition-colors">
          <X size={20} />
        </button>
      )}

      <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
        <User className="text-red-600" size={24} />
        Editar Mi Información
      </h2>

      {status.message && (
        <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm border ${
          status.type === "success" ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-600 border-red-200"
        }`}>
          {status.type === "success" ? <CheckCircle size={20} className="flex-shrink-0" /> : <AlertCircle size={20} className="flex-shrink-0" />}
          <p className="font-medium">{status.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre</label>
            <input 
              type="text" name="name" required placeholder="TU NOMBRE"
              value={formData.name} onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 uppercase" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Apellido</label>
            <input 
              type="text" name="last_name" required placeholder="TU APELLIDO"
              value={formData.last_name} onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 uppercase" 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Correo Electrónico</label>
          <input 
            type="email" name="email" required placeholder="tu@correo.com"
            value={formData.email} onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500" 
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tipo de Sangre</label>
            <input 
              type="text" name="blood_type" placeholder="EJ: O+"
              value={formData.blood_type} onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 uppercase" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Teléfono de Emergencia</label>
            <input 
              type="tel" name="emergency_phone" required placeholder="EJ: 311 123 4567"
              value={formData.emergency_phone} onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 uppercase" 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre del Contacto de Emergencia</label>
          <input 
            type="text" name="emergency_contact" required placeholder="NOMBRE DE TU CONTACTO"
            value={formData.emergency_contact} onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 uppercase" 
          />
        </div>

        <div className="pt-4">
          <button 
            type="submit" disabled={loading}
            className="w-full flex items-center justify-center gap-2 text-white py-3.5 px-4 rounded-xl font-bold transition-all duration-200 disabled:opacity-50 shadow-md bg-slate-900 hover:bg-slate-800"
          >
            {loading ? "Guardando..." : <><Save size={20} /> Guardar Cambios</>}
          </button>
        </div>
      </form>
    </div>
  );
}