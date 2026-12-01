import React from 'react';
import { 
  Shield, 
  Zap, 
  Users, 
  Car, 
  Clock, 
  Heart 
} from 'lucide-react';

const Beneficios = () => {
  const listaBeneficios = [
    {
      icon: <Shield size={36} strokeWidth={1.5} className="text-slate-900" />,
      title: "Protege la información personal",
      desc: "Ni quien llama ni mi contacto de emergencia ven sus números."
    },
    {
      icon: (
        <div className="bg-slate-900 p-2.5 rounded-full">
          <Zap size={28} className="text-white fill-white" />
        </div>
      ),
      title: "Respuesta rápida",
      desc: "En segundos, la ayuda está en camino."
    },
    {
      icon: <Users size={36} strokeWidth={1.5} className="text-slate-900" />,
      title: "Facilita la comunicación",
      desc: "Con familiares o contactos autorizados."
    },
    {
      icon: <Car size={36} strokeWidth={1.5} className="text-slate-900" />,
      title: "Ideal para vehículos",
      desc: "Autos, motos, transporte público, empresas y zonas de alto riesgo."
    },
    {
      icon: (
        <div className="relative flex items-center justify-center">
          <Clock size={36} strokeWidth={1.5} className="text-slate-900" />
          <span className="absolute text-[8px] font-bold text-slate-900 mt-[1px]">24</span>
        </div>
      ),
      title: "Disponible 24/7",
      desc: "Siempre que lo necesites."
    },
    {
      icon: <Heart size={36} strokeWidth={1.5} className="text-slate-900" />,
      title: "Más vidas seguras",
      desc: "Porque cada segundo cuenta."
    }
  ];

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-8">
        
        {/* Título */}
        <div className="mb-10 lg:mb-12 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Beneficios <span className="text-slate-900">principales</span>
          </h2>
        </div>

        {/* Cuadrícula de beneficios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-y-12 lg:gap-x-8">
          
          {listaBeneficios.map((beneficio, index) => (
            <div 
              key={index} 
              className={`
                flex flex-col items-start p-6 lg:p-4 lg:px-8 rounded-2xl lg:rounded-none bg-slate-50 lg:bg-transparent
                ${index % 3 !== 0 ? 'lg:border-l border-gray-200' : ''} 
                ${index >= 3 ? 'lg:border-t lg:pt-10 border-gray-200' : ''}
              `}
            >
              {/* Icono */}
              <div className="mb-4 h-12 flex items-end">
                {beneficio.icon}
              </div>

              {/* Título */}
              <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">
                {beneficio.title}
              </h3>

              {/* Descripción */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {beneficio.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Beneficios;