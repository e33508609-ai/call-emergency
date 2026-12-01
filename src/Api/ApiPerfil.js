import { jwtDecode } from "jwt-decode";

export const obtenerPerfilUsuario = () => {
  try {
    const token = localStorage.getItem("token");
    
    if (!token) return null;

    // Limpiamos las comillas si se guardó con JSON.stringify
    const cleanToken = token.replace(/^"|"$/g, '');
    
    // Decodificamos el token
    const decoded = jwtDecode(cleanToken);
    console.log("Datos del token:", decoded);
    
    // 👇 AHORA SÍ: Buscamos full_name (el campo real de tu token)
    return {
      name: decoded.full_name || decoded.name || "Usuario",
      email: decoded.email || decoded.sub || "",
    };
    
  } catch (error) {
    console.error("Error al decodificar el token:", error);
    return null;
  }
};