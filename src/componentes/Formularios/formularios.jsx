import React, { useState } from 'react';
import { UserPlus, ArrowUp, CheckCircle, AlertCircle } from 'lucide-react';
import { crearContacto } from '../../Api/ApiCrearUsuario'; 

const Formularios = () => {
  const [formData, setFormData] = useState({
    name: "",
    last_name: "",
    email: "",
    blood_type: "",
    emergency_contact: "",
    emergency_phone: "",
    accept_terms: false,
    referral_code: "",
  });

  // 👇 Estados para manejar los mensajes de la API
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
    // Limpiamos el mensaje cuando el usuario vuelve a escribir
    if (status.message) setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await crearContacto(formData);
      
      // Si todo sale bien:
      setStatus({ 
        type: "success", 
        message: "¡Registro exitoso! Tu cuenta ha sido creada." 
      });
      
      // Limpiamos el formulario
      setFormData({
        name: "",
        last_name: "",
        email: "",
        blood_type: "",
        emergency_contact: "",
        emergency_phone: "",
        accept_terms: false,
        referral_code: "",
      });
      
    } catch (error) {
      console.error("Error al registrar:", error);
      
      // 👇 Extraemos el mensaje exacto del backend (como el del código de referido)
      if (error.response && error.response.data && error.response.data.msg) {
        setStatus({ 
          type: "error", 
          message: error.response.data.msg 
        });
      } else if (error.response && error.response.data && error.response.data.detail) {
        // Por si el backend devuelve el formato de validación de FastAPI
        const detail = error.response.data.detail;
        const msg = Array.isArray(detail) ? detail[0].msg : "Datos inválidos";
        setStatus({ type: "error", message: `Error: ${msg}` });
      } else {
        // Error genérico si no hay mensaje del servidor
        setStatus({ 
          type: "error", 
          message: "Hubo un error al registrar. Revisa tus datos e intenta de nuevo." 
        });
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div id="formulario-registro" className="min-h-screen bg-gray-50 flex items-center justify-center py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-2xl w-full bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200">
        
        <button 
          onClick={scrollToTop} 
          className="flex items-center text-sm text-slate-600 hover:text-slate-900 transition-colors mb-6 w-fit font-semibold"
        >
          <ArrowUp size={16} className="mr-2" /> Volver arriba
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Crear Cuenta</h2>
          <p className="mt-2 text-sm text-gray-600">
            Registra tu información para protegerte en la vía.
          </p>
        </div>

        {/* 👇 AQUÍ SE MUESTRAN LOS MENSAJES DE LA API */}
        {status.message && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 border ${
            status.type === "success" 
              ? "bg-green-50 border-green-200 text-green-700" 
              : "bg-red-50 border-red-200 text-red-600"
          }`}>
            {status.type === "success" ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            )}
            <p className="font-medium text-sm">{status.message}</p>
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          
          {/* SECCIÓN 1: Datos Personales */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
              <input 
                type="text" name="name" required 
                value={formData.name} onChange={handleChange} 
                className="block w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
              <input 
                type="text" name="last_name" required 
                value={formData.last_name} onChange={handleChange} 
                className="block w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
            <input 
              type="email" name="email" required 
              value={formData.email} onChange={handleChange} 
              className="block w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm" 
            />
            <p className="text-xs text-gray-500 mt-2">Tu contraseña por defecto será la parte antes del @.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Sangre</label>
              <input 
                type="text" name="blood_type" placeholder="Ej: O+" 
                value={formData.blood_type} onChange={handleChange} 
                className="block w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Código Referido (Opcional)</label>
              <input 
                type="text" name="referral_code" 
                value={formData.referral_code} onChange={handleChange} 
                className="block w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm" 
              />
            </div>
          </div>

          {/* SECCIÓN 2: Contacto de Emergencia */}
          <div className="border-t border-gray-200 pt-5 mt-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4">Contacto de Emergencia</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                <input 
                  type="text" name="emergency_contact" required 
                  value={formData.emergency_contact} onChange={handleChange} 
                  className="block w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                <input 
                  type="tel" name="emergency_phone" required 
                  value={formData.emergency_phone} onChange={handleChange} 
                  className="block w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-base sm:text-sm" 
                />
              </div>
            </div>
          </div>

          {/* Términos y Condiciones */}
          <div className="flex items-start mt-6 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <input 
              type="checkbox" name="accept_terms" required 
              checked={formData.accept_terms} onChange={handleChange} 
              className="h-5 w-5 mt-0.5 text-red-600 focus:ring-red-500 border-gray-300 rounded cursor-pointer" 
            />
            <label className="ml-3 block text-sm text-gray-700 leading-tight cursor-pointer">
              Acepto los términos y condiciones y la política de privacidad.
            </label>
          </div>

          {/* Botón de Enviar */}
          <button 
            type="submit" 
            className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-lg shadow-md text-base font-bold text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 active:scale-[0.98] mt-6"
          >
            Registrarse
            <UserPlus size={20} className="ml-2" />
          </button>

        </form>
      </div>
    </div>
  );
};

export default Formularios;