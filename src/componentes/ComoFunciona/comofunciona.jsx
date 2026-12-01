import React from 'react';
import { 
  QrCode, 
  MessageCircle, 
  Headphones, 
  PhoneCall, 
  ShieldCheck, 
  ChevronRight 
} from 'lucide-react';

const ComoFunciona = () => {
  const pasos = [
    {
      num: 1,
      title: "Escanea",
      desc: "el código QR ubicado en el vehículo o en la vía.",
      icon: <QrCode size={32} className="text-slate-900" strokeWidth={1.5} />,
    },
    {
      num: 2,
      title: "Se abre",
      desc: "un chat de WhatsApp empresarial con Call Emergency.",
      icon: <MessageCircle size={32} className="text-green-500 fill-green-500/20" strokeWidth={1.5} />,
    },
    {
      num: 3,
      title: "Se notifica",
      desc: "al contacto de emergencia (sin mostrar números personales).",
      icon: <Headphones size={32} className="text-slate-900" strokeWidth={1.5} />,
    },
    {
      num: 4,
      title: "Se establece",
      desc: "la comunicación para brindar apoyo y asistencia.",
      icon: <PhoneCall size={32} className="text-slate-900" strokeWidth={1.5} />,
    },
    {
      num: 5,
      title: "Se protege",
      desc: "la privacidad de ambas partes.",
      icon: <ShieldCheck size={32} className="text-slate-900 fill-slate-900/10" strokeWidth={1.5} />,
    }
  ];

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-8">
        
        {/* Título de la sección */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900">
            ¿Cómo <span className="text-red-600">funciona</span>?
          </h2>
        </div>

        {/* Contenedor de los pasos */}
        <div className="relative">
          
          {/* Línea vertical conectora (solo visible en móvil y tablet) */}
          <div className="absolute left-6 top-10 bottom-10 w-0.5 bg-slate-200 md:hidden z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 items-start">
            
            {pasos.map((paso, index) => (
              <div 
                key={paso.num} 
                // En móvil: flex-row (icono izquierda, texto derecha)
                // En PC: flex-col (todo centrado)
                className="relative flex flex-row lg:flex-col items-start lg:items-center text-left lg:text-center group z-10"
              >
                
                {/* Contenedor del Icono y la Bolita */}
                <div className="relative flex-shrink-0 mr-4 lg:mr-0 mb-0 lg:mb-6 mt-1 lg:mt-4">
                  
                  {/* Bolita del número (Ajustada para móvil) */}
                  <div className="absolute -top-2 -left-2 lg:-top-4 lg:-left-1/2 lg:translate-x-6 z-20 w-7 h-7 lg:w-10 lg:h-10 bg-red-600 text-white text-xs lg:text-base font-bold rounded-full flex items-center justify-center shadow-md border-2 border-white">
                    {paso.num}
                  </div>

                  {/* Icono principal */}
                  <div className="p-3 lg:p-4 rounded-full bg-slate-50 border border-slate-100 group-hover:bg-slate-100 transition-colors">
                    {paso.icon}
                  </div>
                </div>

                {/* Texto */}
                <div className="flex-1">
                  <h3 className="text-lg lg:text-xl font-bold text-slate-900 mb-1 lg:mb-2">
                    {paso.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed lg:px-2">
                    {paso.desc}
                  </p>
                </div>

                {/* Flecha separadora (Solo en PC) */}
                {index < pasos.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-6 text-slate-300">
                    <ChevronRight size={32} strokeWidth={3} />
                  </div>
                )}
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

export default ComoFunciona;