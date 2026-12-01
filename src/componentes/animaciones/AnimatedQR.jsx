import { useEffect, useState } from "react";
import { Check } from "lucide-react"; // 👈 Importamos el chulo de Lucide

export default function AnimatedQR() {
  const [grid, setGrid] = useState([]);
  const [isScanned, setIsScanned] = useState(false); // Estado para el chulo

  const generateQR = () => {
    const size = 12; 
    const newGrid = [];
    for (let i = 0; i < size * size; i++) {
      newGrid.push(Math.random() > 0.55);
    }
    setGrid(newGrid);
  };

  useEffect(() => {
    // 1. Generamos el primer QR
    generateQR(); 
    setIsScanned(false);

    // 2. Creamos un ciclo de animación
    const runAnimation = () => {
      // Primero, mostramos el QR escaneando
      setIsScanned(false);
      
      // Después de 2 segundos (cuando el láser llega abajo), mostramos el chulo
      setTimeout(() => {
        setIsScanned(true);
        generateQR(); // Generamos un nuevo patrón de fondo por si acaso
        
        // Después de 1.5 segundos mostrando el chulo, volvemos a empezar
        setTimeout(() => {
          setIsScanned(false);
        }, 1500); 
      }, 2000); 
    };

    // Ejecutamos el ciclo cada 4 segundos (2s de escaneo + 1.5s de chulo + 0.5s de pausa)
    const interval = setInterval(runAnimation, 4000);
    
    // Iniciamos el primer ciclo de inmediato
    runAnimation();

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-2xl border-4 border-slate-800 relative z-10 overflow-hidden w-[280px] h-[280px] transition-all duration-500">
      
      <p className={`absolute top-6 text-slate-800 font-bold text-sm tracking-widest uppercase z-30 transition-opacity duration-300 ${isScanned ? 'opacity-0' : 'opacity-100'}`}>
        Escaneando...
      </p>

      {/* Contenedor del QR o Chulo */}
      <div className="relative p-2 rounded-xl bg-white z-10 flex items-center justify-center w-full h-full">
        
        {/* 1. EL QR (Se desvanece cuando es escaneado) */}
        <div className={`grid grid-cols-12 gap-[2px] w-48 h-48 transition-all duration-500 ${isScanned ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}>
          {grid.map((isFilled, index) => (
            <div
              key={index}
              className={`w-full h-full rounded-[1px] transition-all duration-700 ease-in-out ${
                isFilled ? "bg-slate-900 scale-100 opacity-100" : "bg-transparent scale-0 opacity-0"
              }`}
            />
          ))}
        </div>

        {/* 2. EL CHULO (Aparece con una animación de resorte) */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isScanned ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <div className="bg-green-100 p-6 rounded-full shadow-[0_0_30px_rgba(34,197,94,0.4)]">
            <Check className="w-24 h-24 text-green-500 stroke-[3]" />
          </div>
        </div>

        {/* 3. EL LÁSER (Solo se muestra si no ha sido escaneado) */}
        {!isScanned && (
          <div 
            className="absolute left-0 right-0 h-[3px] bg-red-500 shadow-[0_0_10px_2px_rgba(239,68,68,0.8)] z-20 pointer-events-none"
            style={{ animation: 'scan 2s ease-in-out infinite' }}
          />
        )}
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}