import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom'; // 👈 Importamos useLocation
import Navbar from '../../componentes/Nav/nav';
import Hero from '../../componentes/Hero/hero';
import ComoFunciona from '../../componentes/ComoFunciona/comofunciona';
import Beneficios from '../../componentes/beneficios/Beneficios';
import Formularios from '../../componentes/Formularios/formularios';

const Home = () => {
  const location = useLocation(); // 👈 Hook para leer el estado que envía el Login

  useEffect(() => {
    // Si venimos del Login con la instrucción de scroll
    if (location.state?.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        // Un pequeño delay para asegurar que el DOM ya cargó
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]); // Se ejecuta cada vez que cambia la ubicación

  return (
    <>
      <Navbar />
      <Hero />
      <ComoFunciona />
      <Beneficios />
      
      {/* 👇 Envolvemos el formulario en un div con el ID para que el scroll lo encuentre */}
      <div id="formulario-registro">
        <Formularios />
      </div>
    </>
  );
};

export default Home;