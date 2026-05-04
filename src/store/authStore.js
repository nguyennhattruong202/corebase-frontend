import { create } from "zustand";

export const useAuthStore = create((set) => ({
    accessToken: null,

    setToken: (token) => {
        localStorage.setItem("access-token", token);
        set({ accessToken: token });
    },

    clearToken: () => {
        localStorage.removeItem("token");
        set({ accessToken: null });
    },
}));