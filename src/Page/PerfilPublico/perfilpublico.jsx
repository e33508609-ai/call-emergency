import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Phone, AlertCircle, Shield, User } from 'lucide-react';
import { getInfoPublica } from '../../Api/ApiQrPublic';

export default function PerfilPublico() {
  const { publicCode } = useParams(); 
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarInfo = async () => {
      try {
        const data = await getInfoPublica(publicCode);
        setPerfil(data);
      } catch (err) {
        setError("Código QR no válido o información no encontrada.");
      } finally {
        setLoading(false);
      }
    };
    cargarInfo();
  }, [publicCode]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <p className="animate-pulse text-lg">Buscando información de emergencia...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-6 text-center">
        <AlertCircle size={64} className="text-red-500 mb-4" />
        <h2 className="text-2xl font-bold mb-2">QR No Válido</h2>
        <p className="text-slate-400 mb-6">{error}</p>
        <Link to="/" className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-bold transition-colors">
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-3 sm:p-4 relative overflow-hidden">
      
      {/* Fondo decorativo sutil */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black opacity-50 z-0"></div>

      {/* Tarjeta de Emergencia */}
      <div className="max-w-md w-full bg-white rounded-[2rem] shadow-2xl overflow-hidden relative z-10 animate-fade-in-up">
        
        {/* Cabecera Roja */}
        <div className="bg-red-600 p-6 sm:p-8 text-center text-white relative">
          <div className="absolute top-0 left-0 w-full h-full bg-black/10"></div>
          <AlertCircle size={48} className="mx-auto mb-2 relative z-10" />
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-widest relative z-10">Emergencia</h1>
          <p className="text-red-100 text-sm mt-1 relative z-10">Información de contacto</p>
        </div>

        {/* Datos del Contacto */}
        <div className="p-6 sm:p-8 space-y-6">
          
          <div className="text-center pb-6 border-b border-gray-100">
            <div className="bg-slate-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-inner">
              <User size={48} className="text-slate-400" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {perfil.name} {perfil.last_name}
            </h2>
          </div>

          {/* Botón de Llamada (Grande y fácil de tocar) */}
          <div>
            <p className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 text-center">
              Llamar a Contacto de Emergencia
            </p>
            <a 
              href={`tel:${perfil.emergency_phone}`}
              className="w-full flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white py-4 sm:py-5 rounded-2xl font-black text-lg sm:text-xl transition-all duration-200 shadow-lg active:scale-95"
            >
              <Phone size={28} className="animate-pulse" />
              Llamar a {perfil.emergency_contact.split(' ')[0]}
            </a>
            <p className="text-center text-gray-600 font-medium text-sm mt-3 bg-gray-50 py-2 rounded-lg">
              {perfil.emergency_phone}
            </p>
          </div>

          {/* Información Adicional Pública */}
          {perfil.additional_info && perfil.additional_info.length > 0 && (
            <div className="pt-6 border-t border-gray-100">
              <h3 className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center justify-center gap-2">
                <Shield size={16} /> Datos Médicos / Adicionales
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {perfil.additional_info.map((info, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col justify-center text-center">
                    <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider mb-1">{info.field_name}</p>
                    <p className="font-bold text-slate-900 text-base">{info.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Estilo para la animación de entrada */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}