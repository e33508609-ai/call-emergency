import { useState } from "react";
import { User, X, Menu } from "lucide-react"; 
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // 1. Restauramos la función del scroll
  const scrollToForm = (e) => {
    e.preventDefault(); 
    setIsOpen(false); // Cerramos el menú si está abierto en móvil
    const element = document.getElementById("formulario-registro");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-gray-100/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="w-full pl-4 pr-6 sm:pl-8">
          <div className="flex items-center justify-between h-20">
            
            {/* LOGO */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center transition-transform hover:scale-105 duration-300">
                <img
                  src="/imagenes/logo.png"
                  alt="Call Emergency"
                  className="h-16 w-auto object-contain"
                />
              </Link>
            </div>

            {/* DERECHA (Botones de escritorio) */}
            <div className="flex items-center gap-3">
              
              {/* 2. Botón Registrarse vuelve a usar scrollToForm */}
              <button
                onClick={scrollToForm}
                className="hidden sm:flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Registrarse</span>
              </button>

              {/* Botón Login (Este sí va a la ruta /login) */}
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <User size={18} strokeWidth={2.5} /> 
                <span>Iniciar Sesión</span>
              </Link>

              {/* Botón hamburguesa móvil */}
              <button
                onClick={() => setIsOpen(true)}
                className="md:hidden text-gray-700 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-200 transition-colors focus:outline-none"
                aria-label="Abrir menú"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MENÚ MÓVIL */}
      <div
        className={`fixed inset-0 z-[100] bg-slate-900 flex flex-col transition-all duration-500 ease-in-out ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <img
            src="/imagenes/logo.png"
            alt="Call Emergency"
            className="h-12 w-auto object-contain brightness-0 invert"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-colors focus:outline-none"
          >
            <X size={32} />
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center p-6 space-y-6">
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Bienvenido</h2>
            <p className="text-slate-400">Elige una opción para continuar</p>
          </div>

          <div className="w-full max-w-sm flex flex-col gap-4">
            
            {/* 3. Botón Registrarse Móvil vuelve a usar scrollToForm */}
            <button
              onClick={scrollToForm}
              className="w-full flex justify-center items-center gap-3 bg-red-600 hover:bg-red-700 text-white text-lg font-bold px-6 py-4 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Registrarse
            </button>
            
            {/* Botón Login Móvil */}
            <Link
              to="/login"
              onClick={() => setIsOpen(false)} 
              className="w-full flex justify-center items-center gap-3 bg-slate-800 hover:bg-slate-700 text-white text-lg font-bold px-6 py-4 rounded-xl shadow-lg border border-slate-700 transition-all duration-300 transform hover:scale-105"
            >
              <User size={24} strokeWidth={2.5} /> 
              Iniciar Sesión
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}