import React, { useState, useEffect } from 'react';
import { Building2, MapPin, Phone, Hash, AlertCircle } from 'lucide-react';
import { listarEntidades } from '../../Api/ApiEntidades';

export default function ListaEntidades() {
  const [entidades, setEntidades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cargarEntidades = async () => {
    setLoading(true);
    try {
      const data = await listarEntidades();
      setEntidades(data);
    } catch (err) {
      console.error("Error al cargar entidades:", err);
      if (err.response?.status === 403) {
        setError("No tienes permisos para ver las entidades.");
      } else {
        setError("Error al cargar la lista de entidades.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarEntidades();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center">
        <p className="text-gray-500 animate-pulse">Cargando entidades...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-200 flex items-center gap-3 justify-center">
        <AlertCircle size={24} />
        <p className="font-semibold">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Building2 className="text-red-600" size={24} />
          Entidades Registradas
        </h2>
        <span className="bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">
          {entidades.length} Total
        </span>
      </div>

      {entidades.length === 0 ? (
        <div className="p-10 text-center text-gray-500">
          No hay entidades registradas en el sistema.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                <th className="p-4 font-semibold">Entidad / NIT</th>
                <th className="p-4 font-semibold">Contacto</th>
                <th className="p-4 font-semibold">Ubicación</th>
                <th className="p-4 font-semibold">Fecha Creación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {entidades.map((entidad) => (
                <tr key={entidad.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-slate-900">{entidad.name}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <Hash size={12} /> {entidad.nit} | Código: {entidad.code}
                    </p>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-slate-800 flex items-center gap-2">
                      <Phone size={14} className="text-green-600" /> {entidad.phone}
                    </p>
                  </td>
                  <td className="p-4">
                    <p className="text-sm text-slate-800 flex items-center gap-2">
                      <MapPin size={14} className="text-blue-600" /> {entidad.city}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{entidad.address}</p>
                  </td>
                  <td className="p-4 text-sm text-gray-500">
                    {new Date(entidad.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}