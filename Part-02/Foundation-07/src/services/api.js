//Here we'll make api calls

import axios from "axios";
import { tokenStore } from "./tokenStore";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json"
    },
});


//bich me rokne ka kaam
api.interceptors.request.use((config) => {
    const token = tokenStore.getAccess();

    if(token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});



api.interceptors.response.use(
    response => response,

    async (error) => {
        const status = error.response?.status;
        const originalRequest = error.config;

        if (status === 401 && !originalRequest._retry) {

            originalRequest._retry = true;

            try {
                const newAccessToken = await tokenStore.getRefresh();

                tokenStore.set(newAccessToken);

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                return api.request(originalRequest);

            } catch (err) {
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
);


