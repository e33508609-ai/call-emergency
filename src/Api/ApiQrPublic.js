import axios from "axios"; 
import { API_URL } from "./ApiGlobal";

export const getInfoPublica = async (publicCode) => {
    try {
        const response = await axios.get(`${API_URL}/api/qr/${publicCode}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};