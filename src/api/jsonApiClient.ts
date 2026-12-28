import { apiClient } from "./apiClient";

export const jsonApiClient = apiClient("https://jsonplaceholder.typicode.com");

jsonApiClient.interceptors.request.use(
    (config) => {
        console.log(config);
        config.headers['X-Custom-Header'] = 'json-api';
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

jsonApiClient.interceptors.response.use(
    (response) => {
        console.log("[JSON RESPONSE] : ", response);
        return response;
    },
    (error) => {
        console.log("[JSON ERROR] : ", error);
        return Promise.reject(error);
    }
);