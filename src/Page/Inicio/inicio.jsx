import React, { useState, useEffect } from 'react';
import { User, Heart, Phone, Mail, Shield, PlusCircle, Pencil, X, LogOut, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FormularioInfo from '../../componentes/Formularios/AgregarInfo'; 
import FormularioPerfil from '../../componentes/Formularios/FormularioPerfil'; 
import { obtenerPerfilUsuario } from '../../Api/ApiPerfil'; 
import { getMiInformacionQr } from '../../Api/ApiQr'; 

const Inicio = () => {
  const navigate = useNavigate();
  
  const [editando, setEditando] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [loadingPerfil, setLoadingPerfil] = useState(true);
  const [errorPerfil, setErrorPerfil] = useState("");
  const [userName, setUserName] = useState("Usuario");
  
  const [mostrarFormularioInfo, setMostrarFormularioInfo] = useState(false);
  const [mostrarFormularioPerfil, setMostrarFormularioPerfil] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  const cargarPerfil = async () => {
    setLoadingPerfil(true);
    try {
      const data = await getMiInformacionQr();
      setPerfil(data);
      if (data.name) setUserName(data.name);
    } catch (error) {
      console.error("Error al cargar el perfil:", error);
      setErrorPerfil("No se pudo cargar tu información de emergencia.");
    } finally {
      setLoadingPerfil(false);
    }
  };

  useEffect(() => {
    const perfilToken = obtenerPerfilUsuario();
    if (perfilToken && perfilToken.name) setUserName(perfilToken.name);
    cargarPerfil();
  }, []);

  const handleSuccess = () => {
    setEditando(null); 
    setMostrarFormularioInfo(false);
    setMostrarFormularioPerfil(false);
    setFormVisible(false);
    cargarPerfil(); 
  };

  const handleCancel = () => {
    setFormVisible(false);
    setTimeout(() => {
      setEditando(null);
      setMostrarFormularioInfo(false);
      setMostrarFormularioPerfil(false);
    }, 300);
  };

  const handleEditClick = (info) => {
    setEditando(info);
    setMostrarFormularioInfo(true);
    setTimeout(() => setFormVisible(true), 50); 
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-10 px-3 sm:px-6 lg:px-8">
      
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
        
        {/* Encabezado */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Bienvenido, <span className="text-red-600 uppercase">{userName}</span>
            </h1>
            <p className="text-gray-500 mt-1 sm:mt-2 text-sm sm:text-lg">
              Tu información de emergencia.
            </p>
          </div>
          
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button 
              onClick={() => setMostrarFormularioPerfil(true)}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg shadow-sm hover:bg-slate-800 transition-colors flex-1 sm:flex-none"
            >
              <Edit size={18} />
              <span className="font-semibold text-sm">Editar Perfil</span>
            </button>
            <button 
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg shadow-sm hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors flex-1 sm:flex-none"
            >
              <LogOut size={18} />
              <span className="font-semibold text-sm">Salir</span>
            </button>
          </div>
        </div>

        <div className="relative min-h-[500px]">
          
          {/* TARJETA DE PERFIL */}
          <div className={`transition-all duration-500 ease-in-out ${(mostrarFormularioInfo || mostrarFormularioPerfil) ? 'hidden sm:opacity-0 sm:scale-95 sm:pointer-events-none' : 'opacity-100 scale-100'}`}>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              
              <div className="bg-slate-900 p-5 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
                <div className="bg-white/10 p-3 sm:p-4 rounded-full border border-white/20 flex-shrink-0">
                  <User size={32} className="text-white sm:w-10 sm:h-10" />
                </div>
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-3xl font-bold text-white mb-1 uppercase">
                    {userName} {perfil?.last_name || ""}
                  </h2>
                  <p className="text-slate-300 flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-base uppercase">
                    <Mail size={14} className="sm:w-4 sm:h-4" /> {perfil?.email || "Cargando..."}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-8">
                {loadingPerfil ? (
                  <div className="flex justify-center py-10">
                    <p className="text-gray-500 animate-pulse font-medium text-sm sm:text-base">Cargando información...</p>
                  </div>
                ) : errorPerfil ? (
                  <div className="bg-red-50 text-red-600 p-3 sm:p-4 rounded-lg text-center border border-red-200 font-medium text-sm sm:text-base">
                    {errorPerfil}
                  </div>
                ) : perfil ? (
                  <div className="space-y-6 sm:space-y-8">
                    
                    {/* GRID DE 4 BLOQUES PERFECTAMENTE ALINEADOS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 items-start">
                      
                      {/* Tipo de Sangre */}
                      <div className="flex flex-col items-center justify-start text-center h-full">
                        <div className="mb-2 h-8 flex items-end justify-center">
                          <Heart className="text-red-600" size={24} />
                        </div>
                        <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Tipo de Sangre</p>
                        <p className="text-lg sm:text-2xl font-black text-slate-900 mt-1 uppercase">{perfil.blood_type || "--"}</p>
                      </div>

                      {/* Código Público */}
                      <div className="flex flex-col items-center justify-start text-center h-full">
                        <div className="mb-2 h-8 flex items-end justify-center">
                          <Shield className="text-blue-600" size={24} />
                        </div>
                        <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Código Público</p>
                        <p className="text-sm font-mono font-bold text-slate-900 mt-1 uppercase">{perfil.public_code || "No generado"}</p>
                      </div>

                      {/* Contacto */}
                      <div className="flex flex-col items-center justify-start text-center h-full">
                        <div className="mb-2 h-8 flex items-end justify-center">
                          <Phone className="text-green-600" size={24} />
                        </div>
                        <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Contacto</p>
                        <p className="font-bold text-slate-900 text-sm leading-tight mt-1 uppercase">{perfil.emergency_contact || "-"}</p>
                        <p className="text-xs text-gray-600 font-medium uppercase">{perfil.emergency_phone || "-"}</p>
                      </div>

                      {/* Info Adicional */}
                      <div className="flex flex-col items-center justify-start text-center h-full">
                        <div className="mb-2 h-8 flex items-end justify-center">
                          <PlusCircle className="text-gray-400" size={24} />
                        </div>
                        <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-wider">Info. Adicional</p>
                        {perfil.additional_info && perfil.additional_info.length > 0 ? (
                          <p className="text-sm font-bold text-slate-900 mt-1 uppercase">
                            {perfil.additional_info.length} campos
                          </p>
                        ) : (
                          <p className="text-sm text-gray-400 italic mt-1 uppercase">Vacío</p>
                        )}
                      </div>

                    </div>

                    {/* Sección de Info Adicional Detallada */}
                    <div className="pt-5 sm:pt-6 border-t border-gray-200">
                      <div className="flex justify-between items-center mb-3 sm:mb-4">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                          <PlusCircle size={18} className="text-gray-400" />
                          Detalle de Información Adicional
                        </h3>
                        
                        {!mostrarFormularioInfo && !editando && (
                          <button 
                            onClick={() => {
                              setMostrarFormularioInfo(true);
                              setTimeout(() => setFormVisible(true), 50);
                            }}
                            className="text-xs sm:text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-colors"
                          >
                            <PlusCircle size={14} /> Agregar
                          </button>
                        )}
                      </div>
                      
                      {perfil.additional_info && perfil.additional_info.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                           {perfil.additional_info.map(info => (
                             <div key={info.id} className="bg-gray-50 p-3 sm:p-4 rounded-xl border border-gray-100 flex justify-between items-center group">
                               <div>
                                 <p className="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider mb-0.5">{info.field_name}</p>
                                 <p className="font-semibold text-slate-800 text-sm uppercase">{info.value}</p>
                               </div>
                               <button 
                                 onClick={() => handleEditClick(info)}
                                 className="text-gray-400 hover:text-red-600 p-2 sm:opacity-0 group-hover:opacity-100 transition-opacity"
                                 title="Editar"
                               >
                                 <Pencil size={16} />
                               </button>
                             </div>
                           ))}
                        </div>
                      ) : (
                        <div className="bg-gray-50 rounded-xl p-5 sm:p-6 text-center border border-dashed border-gray-300">
                          <p className="text-gray-500 text-xs sm:text-sm">Aún no has agregado información adicional.</p>
                        </div>
                      )}
                    </div>

                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* FORMULARIO DE INFO ADICIONAL EN DESKTOP */}
          <div className={`hidden sm:block transition-all duration-500 ease-in-out ${mostrarFormularioInfo ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-4 pointer-events-none absolute top-0 left-0 w-full'}`}>
             {mostrarFormularioInfo && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 relative">
                  {/* 👇 X solo visible cuando es modo AGREGAR (no editar) */}
                  {!editando && (
                    <button 
                      onClick={handleCancel}
                      className="absolute top-4 right-4 z-10 text-gray-400 hover:text-red-600 bg-gray-100 hover:bg-red-50 p-2 rounded-full transition-colors"
                      title="Cerrar formulario"
                    >
                      <X size={20} />
                    </button>
                  )}

                  <FormularioInfo 
                    infoToEdit={editando} 
                    onSuccess={handleSuccess} 
                    onCancelEdit={handleCancel} 
                  />
              </div>
             )}
          </div>

          {/* FORMULARIO DE PERFIL EN DESKTOP */}
          <div className={`hidden sm:block transition-all duration-500 ease-in-out ${mostrarFormularioPerfil ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-4 pointer-events-none absolute top-0 left-0 w-full'}`}>
             {mostrarFormularioPerfil && (
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 sm:p-8 relative">
                  <FormularioPerfil 
                    perfilActual={perfil}
                    onSuccess={handleSuccess} 
                    onCancel={() => setMostrarFormularioPerfil(false)} 
                  />
              </div>
             )}
          </div>

        </div>
      </div>

      {/* FORMULARIOS EN MÓVIL */}
      <div className={`sm:hidden fixed inset-0 z-50 bg-white transition-transform duration-300 ease-in-out ${(mostrarFormularioInfo || mostrarFormularioPerfil || editando) ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
            <h2 className="text-lg font-bold text-slate-900 uppercase">
              {mostrarFormularioPerfil ? "EDITAR PERFIL" : editando ? "EDITAR INFORMACIÓN" : "AGREGAR INFORMACIÓN"}
            </h2>
            <button 
              onClick={handleCancel}
              className="text-gray-500 hover:text-red-600 bg-gray-100 p-2 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 pb-10 bg-gray-50">
            {mostrarFormularioPerfil ? (
              <FormularioPerfil 
                perfilActual={perfil}
                onSuccess={handleSuccess} 
                onCancel={handleCancel} 
              />
            ) : (
              <FormularioInfo 
                infoToEdit={editando} 
                onSuccess={handleSuccess} 
                // 👇 No pasamos onCancelEdit en móvil para evitar la doble X
                onCancelEdit={undefined} 
              />
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Inicio;