import { create } from "zustand";

interface AuthState {
    isLogin: boolean;
    accessToken: string | null;
    login: (token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    isLogin : false,
    accessToken : null,
    login : (token) => set({
        isLogin : true,
        accessToken : token
    }),
    logout : () => set({
        isLogin : false,
        accessToken : null
    })
}))