import { Navigate } from 'react-router-dom';

export default function RutaProtegida({ children, allowedRoles }) {
  const token = localStorage.getItem("token");

  // Si no hay token, enviamos al login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  let perfil = null;

  // Decodificar token de forma segura
  try {
    const base64Url = token.split('.')[1];

    if (!base64Url) {
      return <Navigate to="/login" replace />;
    }

    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

    const jsonPayload = decodeURIComponent(
      window.atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    perfil = JSON.parse(jsonPayload);

  } catch (error) {
    console.error("Error al decodificar el token", error);
    return <Navigate to="/login" replace />;
  }

  // Validar el rol
  if (allowedRoles && !allowedRoles.includes(perfil.role)) {

    // Contactos y usuarios
    if (perfil.role === "contact" || perfil.role === "user") {
      return <Navigate to="/inicio" replace />;
    }

    // Administrador de entidad
    if (perfil.role === "admin") {
      return <Navigate to="/admin-entity" replace />;
    }

    // Administrador ROOT
    if (perfil.role === "root") {
      return <Navigate to="/admin-root" replace />;
    }

    // Rol desconocido
    return <Navigate to="/login" replace />;
  }

  return children;
}