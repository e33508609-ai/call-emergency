import axiosAuth from "./axiosConfig";

export const crearEmpleado = async (entityId, empleadoData) => {
    try {
        const response = await axiosAuth.post(`/api/entities/${entityId}/employees`, empleadoData);
        return response.data;
    } catch (error) {
        throw error;
    }
};