import React, { useState, useEffect } from 'react';
import { PlusCircle, Edit, CheckCircle, AlertCircle, X, Save } from 'lucide-react';
import { agregarInfoAdicional, actualizarInfoAdicional } from '../../Api/ApiAdditionalInfo';

export default function FormularioInfo({ infoToEdit, onSuccess, onCancelEdit }) {
  const [formData, setFormData] = useState({
    category: "",
    field_name: "",
    value: "",
    visibility: "private",
    sort_order: 0,
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (infoToEdit) {
      // Al editar, también aseguramos que se carguen en mayúsculas
      setFormData({
        category: infoToEdit.category ? infoToEdit.category.toUpperCase() : "",
        field_name: infoToEdit.field_name ? infoToEdit.field_name.toUpperCase() : "",
        value: infoToEdit.value ? infoToEdit.value.toUpperCase() : "",
        visibility: infoToEdit.visibility || "private",
        sort_order: infoToEdit.sort_order || 0,
      });
    } else {
      setFormData({
        category: "", field_name: "", value: "", visibility: "private", sort_order: 0,
      });
    }
    setStatus({ type: "", message: "" });
  }, [infoToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    let finalValue;
    if (name === "sort_order") {
      finalValue = parseInt(value) || 0;
    } else {
      // 👇 CONVERTIMOS A MAYÚSCULAS TODOS LOS CAMPOS DE TEXTO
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
      if (infoToEdit) {
        const dataToUpdate = {
          value: formData.value,
          visibility: formData.visibility,
          sort_order: formData.sort_order,
        };
        await actualizarInfoAdicional(infoToEdit.id, dataToUpdate);
        setStatus({ type: "success", message: "¡Campo actualizado correctamente!" });
        if (onSuccess) setTimeout(() => onSuccess(), 1000);
      } else {
        const response = await agregarInfoAdicional(formData);
        setStatus({ type: "success", message: `¡Campo "${response.field_name}" agregado correctamente!` });
        setFormData({ category: "", field_name: "", value: "", visibility: "private", sort_order: 0 });
        if (onSuccess) onSuccess();
      }
    } catch (error) {
      if (error.response && error.response.status === 401) {
        setStatus({ type: "error", message: "No autorizado. Debes iniciar sesión." });
      } else if (error.response && error.response.status === 422) {
        const detail = error.response.data.detail;
        const msg = Array.isArray(detail) ? detail[0].msg : "Datos inválidos";
        setStatus({ type: "error", message: `Error: ${msg}` });
      } else {
        setStatus({ type: "error", message: "Error al procesar la solicitud." });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full sm:h-auto sm:max-w-2xl mx-auto bg-white flex flex-col sm:rounded-2xl sm:p-8 p-6 relative">
      
      <div className="hidden sm:flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          {infoToEdit ? (
            <><Edit size={22} className="text-red-600" /> Editar Información</>
          ) : (
            <><PlusCircle size={22} className="text-red-600" /> Agregar Información</>
          )}
        </h2>
        
        {infoToEdit && (
          <button onClick={onCancelEdit} className="text-gray-400 hover:text-red-600 transition-colors bg-gray-50 p-2 rounded-full" title="Cancelar edición">
            <X size={20} />
          </button>
        )}
      </div>

      {status.message && (
        <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm border ${
          status.type === "success" ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-600 border-red-200"
        }`}>
          {status.type === "success" ? <CheckCircle size={20} className="flex-shrink-0" /> : <AlertCircle size={20} className="flex-shrink-0" />}
          <p className="font-medium">{status.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col flex-1 space-y-5">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Categoría</label>
            <input 
              type="text" name="category" required placeholder="Ej: ALERGIAS"
              value={formData.category} onChange={handleChange}
              disabled={!!infoToEdit}
              // 👇 Clase uppercase para que se vea en mayúsculas
              className={`w-full px-4 py-3.5 sm:py-2.5 border border-gray-300 rounded-xl text-sm transition-colors focus:outline-none uppercase ${
                infoToEdit ? 'bg-gray-100 cursor-not-allowed text-gray-500' : 'focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white'
              }`} 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nombre del Campo</label>
            <input 
              type="text" name="field_name" required placeholder="Ej: PENICILINA"
              value={formData.field_name} onChange={handleChange}
              disabled={!!infoToEdit}
              // 👇 Clase uppercase
              className={`w-full px-4 py-3.5 sm:py-2.5 border border-gray-300 rounded-xl text-sm transition-colors focus:outline-none uppercase ${
                infoToEdit ? 'bg-gray-100 cursor-not-allowed text-gray-500' : 'focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white'
              }`} 
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Valor</label>
          <input 
            type="text" name="value" required placeholder="Ej: ALÉRGICO SEVERO"
            value={formData.value} onChange={handleChange}
            // 👇 Clase uppercase
            className="w-full px-4 py-3.5 sm:py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm bg-white transition-colors uppercase" 
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Visibilidad</label>
            <select 
              name="visibility" value={formData.visibility} onChange={handleChange}
              className="w-full px-4 py-3.5 sm:py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm bg-white transition-colors appearance-none"
            >
              <option value="private">PRIVADO (SOLO YO)</option>
              <option value="public">PÚBLICO (VISIBLE EN QR)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Orden (Opcional)</label>
            <input 
              type="number" name="sort_order" 
              value={formData.sort_order} onChange={handleChange}
              className="w-full px-4 py-3.5 sm:py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-sm bg-white transition-colors" 
            />
          </div>
        </div>

        <div className="mt-auto pt-6">
          <button 
            type="submit" disabled={loading}
            className={`w-full flex items-center justify-center gap-2 text-white py-4 px-4 rounded-xl font-bold transition-all duration-200 disabled:opacity-50 shadow-md ${
              infoToEdit ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {loading ? (
              "PROCESANDO..."
            ) : infoToEdit ? (
              <><Save size={20} /> ACTUALIZAR CAMBIOS</>
            ) : (
              <><PlusCircle size={20} /> GUARDAR INFORMACIÓN</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}