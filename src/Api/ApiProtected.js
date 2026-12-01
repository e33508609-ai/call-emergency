import axiosAuth from "./axiosConfig"; // Ajusta la ruta

export const getProtectedData = async () => {
    try {
        const response = await axiosAuth.get("/api/protected");
        return response.data;
    } catch (error) {
        throw error;
    }
};