import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type AuthState = {
    accessToken: string | null;
    hasHydrated: boolean;

    setAccessToken: (token: string) => void;
    setHasHydrated: (value: boolean) => void;
    logout: () => void;
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            accessToken: null,
            hasHydrated: false,

            setAccessToken: (token) => {
                set({ accessToken: token });
            },

            setHasHydrated: (value) => {
                set({ hasHydrated: value });
            },

            logout: () => {
                set({ accessToken: null });
            }
        }),
        {
            name: 'auth-storage',

            storage: createJSONStorage(() => localStorage),

            partialize: (state) => ({
                accessToken: state.accessToken
            }),

            onRehydrateStorage: (state) => {
                return () => {
                    state.setHasHydrated(true);
                };
            }
        }
    )
);