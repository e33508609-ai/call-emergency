import { CheckCircle } from "lucide-react";
import AnimatedQR from "../animaciones/AnimatedQR"; 

export default function Hero() {
  return (
    <section className="relative w-full bg-slate-900 flex items-center overflow-hidden min-h-[85vh] lg:min-h-screen py-8 lg:py-0">
      
      {/* Degradado de fondo */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent z-0"></div>

      {/* Luces de fondo */}
      <div className="absolute top-10 right-0 w-64 h-64 lg:w-96 lg:h-96 bg-red-600/20 blur-[100px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 left-0 w-64 h-64 lg:w-80 lg:h-80 bg-blue-500/20 blur-[80px] rounded-full animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col-reverse lg:flex-row lg:grid lg:grid-cols-2 gap-6 lg:gap-20 items-center">
          
          {/* =========================================
              COLUMNA IZQUIERDA (Texto)
              ========================================= */}
          <div className="flex flex-col gap-3 lg:gap-6 text-center lg:text-left w-full">
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-7xl font-extrabold text-white leading-tight">
              ¿Qué es <br />
              <span className="text-white">Call</span> <span className="text-red-600">Emergency?</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-xl text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Es un sistema de identificación QR que permite a cualquier persona, en caso de un accidente de tránsito o emergencia vial, comunicarse de forma rápida y segura con un contacto de emergencia, sin necesidad de compartir números personales.
            </p>

            <div className="mt-2 lg:mt-4 flex items-center gap-3 bg-slate-800/60 p-3 lg:p-4 rounded-lg border border-slate-700 mx-auto lg:mx-0 w-full sm:w-fit backdrop-blur-sm">
              <CheckCircle className="text-red-500 w-5 h-5 lg:w-6 lg:h-6 flex-shrink-0" />
              <p className="text-white font-bold text-xs sm:text-sm lg:text-lg tracking-wide text-left">
                Rápido. Seguro. Sin exponer tu información.
              </p>
            </div>

          </div>

          {/* =========================================
              COLUMNA DERECHA (QR Animado)
              ========================================= */}
          {/* Redujimos la altura del contenedor en móvil a 220px */}
          <div className="relative w-full h-[220px] sm:h-[300px] lg:h-[500px] flex justify-center items-center">
             
             {/* El QR Animado */}
             {/* Usamos scale-75 en móviles para que se vea más pequeño */}
             <div className="transform hover:scale-105 transition-transform duration-500 cursor-pointer scale-75 sm:scale-90 lg:scale-125">
                <AnimatedQR />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}