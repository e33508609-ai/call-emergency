
import axiosAuth from "./axiosConfig";

export const crearContacto = async (contactoData) => {
    try {
        const response = await axiosAuth.post(
            "/api/contacts/new",
            contactoData
        );

        return response.data;
    } catch (error) {
        console.error("Error al crear el contacto:", error);
        throw error;
    }
};

