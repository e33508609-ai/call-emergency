import axiosAuth from "./axiosConfig";

export const getMiInformacionQr = async () => {
    try {
        const response = await axiosAuth.get("/api/qr/me");
        return response.data;
    } catch (error) {
        throw error;
    }
};