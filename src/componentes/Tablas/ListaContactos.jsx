import React, { useState, useEffect, useRef } from 'react';
import { Users, Mail, Heart, Search, Phone, AlertCircle, Download } from 'lucide-react';
import { listarContactos } from '../../Api/ApiContacts';
import QRCode from 'react-qr-code';

export default function ListaContactos() {
  const [contactos, setContactos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filtro, setFiltro] = useState("");
  
  const qrRefs = useRef({});

  const cargarContactos = async () => {
    setLoading(true);
    try {
      const data = await listarContactos();
      setContactos(data);
    } catch (err) {
      console.error("Error al cargar contactos:", err);
      setError("No se pudieron cargar los contactos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarContactos();
  }, []);

  const descargarQR = (publicCode, contactId) => {
    const svgElement = qrRefs.current[contactId]?.querySelector('svg');
    if (!svgElement) {
      alert("No se pudo generar el QR.");
      return;
    }

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = `QR-${publicCode}.png`;
      downloadLink.href = `${pngFile}`;
      downloadLink.click();
    };
    
    img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
  };

  const contactosFiltrados = contactos.filter(c => 
    (c.name?.toLowerCase() || "").includes(filtro.toLowerCase()) || 
    (c.last_name?.toLowerCase() || "").includes(filtro.toLowerCase()) ||
    (c.email?.toLowerCase() || "").includes(filtro.toLowerCase())
  );

  if (loading) return <div className="p-8 text-center text-gray-500 animate-pulse">Cargando contactos...</div>;
  if (error) return <div className="p-8 text-center text-red-500 flex items-center justify-center gap-2"><AlertCircle size={20} /> {error}</div>;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200 bg-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Users className="text-red-600" size={24} />
          Contactos Registrados
        </h2>
        
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nombre..." 
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none text-sm"
          />
        </div>
      </div>

      {contactosFiltrados.length === 0 ? (
        <div className="p-10 text-center text-gray-500">
          No se encontraron contactos.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                <th className="p-4 font-semibold">Contacto</th>
                <th className="p-4 font-semibold">Tipo de Sangre</th>
                <th className="p-4 font-semibold">Contacto de Emergencia</th>
                <th className="p-4 font-semibold">Código Público</th>
                <th className="p-4 font-semibold text-center">QR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {contactosFiltrados.map((contacto) => (
                <tr key={contacto.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-100 p-2 rounded-full">
                        <Users size={20} className="text-slate-500" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 uppercase">{contacto.name} {contacto.last_name}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Mail size={12} /> {contacto.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold uppercase bg-red-100 text-red-700">
                      <Heart size={12} /> {contacto.blood_type || "--"}
                    </span>
                  </td>
                  <td className="p-4">
                    <p className="text-sm font-bold text-slate-900 uppercase">{contacto.emergency_contact}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Phone size={12} /> {contacto.emergency_phone}
                    </p>
                  </td>
                  <td className="p-4">
                    <span className="text-xs font-mono bg-gray-100 text-gray-700 px-2 py-1 rounded uppercase">
                      {contacto.public_code}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div 
                      ref={(el) => { if (el) qrRefs.current[contacto.id] = el; }}
                      style={{ display: 'none' }}
                    >
                      <QRCode 
                        value={`${window.location.origin}/qr/${contacto.public_code}`}
                        size={160}
                        level="H"
                        fgColor="#0f172a"
                      />
                    </div>
                    <button 
                      onClick={() => descargarQR(contacto.public_code, contacto.id)}
                      className="inline-flex items-center justify-center gap-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-lg transition-colors"
                      title="Descargar QR"
                    >
                      <Download size={14} />
                      QR
                    </button>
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