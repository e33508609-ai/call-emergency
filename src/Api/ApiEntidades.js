import axiosAuth from "./axiosConfig";

export const crearEntidad = async (entidadData) => {
    try {
        const response = await axiosAuth.post("/api/entities", entidadData);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const listarEntidades = async () => {
    try {
        const response = await axiosAuth.get("/api/entities");
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const listarUsuarios = async (entityId = null) => {
    try {
        const url = entityId 
            ? `/api/entities/users?entity_id=${entityId}` 
            : "/api/entities/users";
        const response = await axiosAuth.get(url);
        return response.data;
    } catch (error) {
        throw error;
    }
};