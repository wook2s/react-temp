import axios from "axios";

export const apiClient = (baseURL: string) => axios.create({
    baseURL,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json'
    }
});
