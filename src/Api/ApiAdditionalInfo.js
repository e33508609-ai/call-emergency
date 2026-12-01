import axiosAuth from "./axiosConfig";

export const agregarInfoAdicional = async (infoData) => {
    try {
        const response = await axiosAuth.post("/api/contacts/add_additional_info", infoData);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const actualizarInfoAdicional = async (infoId, data) => {
    try {
        // axiosAuth usará el token automáticamente
        const response = await axiosAuth.put(`/api/contacts/update_additional_info/${infoId}`, data);
        return response.data;
    } catch (error) {
        throw error;
    }
};