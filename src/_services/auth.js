import { API } from "../_api";
import { useJwt } from "react-jwt";

export const login = async ({ email, password }) => {
    try {
        const { data } = await API.post('/login', { email, password });
        return data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const register = async (userData) => {
    try {
        const { data } = await API.post('/register', userData);
        return data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}
export const useDecodeToken = (token) => {
    const { decodedToken, isExpired } = useJwt(token);

    try {
        if (isExpired) {
            return {
                success: false,
                message: "Token expired",
                data: null
            };
        }

        return {
            success: true,
            message: "Token valid",
            data: decodedToken
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
            data: null
        };
    }
};