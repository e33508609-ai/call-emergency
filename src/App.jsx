import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Page/Home/home';
import Login from './Page/Login/login';
import Inicio from './Page/Inicio/inicio'; 
import RootPanel from './Page/SuperAdmin/Superadmin'; // Ajusta la ruta si es necesario
import AdminPanel from './Page/Admin/AdminPanel'; // Ajusta la ruta si es necesario
import PerfilPublico from './Page/PerfilPublico/perfilpublico';
import RutaProtegida from './componentes/RutaProtegida/Rutaprotegida';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/qr/:publicCode" element={<PerfilPublico />} />

        {/* Ruta protegida SOLO para contactos */}
        <Route 
          path="/inicio" 
          element={
            <RutaProtegida allowedRoles={["contact", "user"]}>
              <Inicio />
            </RutaProtegida>
          } 
        />

        {/* Ruta protegida SOLO para ROOT */}
        <Route 
          path="/admin-root" 
          element={
            <RutaProtegida allowedRoles={["root"]}>
              <RootPanel />
            </RutaProtegida>
          } 
        />

        {/* Ruta protegida SOLO para ADMINISTRADORES de entidad */}
        <Route 
          path="/admin-entity" 
          element={
            <RutaProtegida allowedRoles={["admin"]}>
              <AdminPanel />
            </RutaProtegida>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;