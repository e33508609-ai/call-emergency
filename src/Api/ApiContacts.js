import axiosAuth from "./axiosConfig";

export const listarContactos = async () => {
    try {
        const response = await axiosAuth.get("/api/contacts");
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const actualizarContacto = async (contactoData) => {
    try {
        // Asumimos que es PUT. Si es PATCH, cámbialo a axiosAuth.patch
        const response = await axiosAuth.put("/api/contacts/update", contactoData);
        return response.data;
    } catch (error) {
        throw error;
    }
};