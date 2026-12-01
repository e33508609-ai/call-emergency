import axiosAuth from "./axiosConfig"; // Ajusta la ruta si es necesario

export const loginUsuario = async (credenciales) => {
    try {
        const response = await axiosAuth.post("/api/login", credenciales);
        return response.data;
    } catch (error) {
        console.error("Error en el login:", error);
        throw error;
    }
};