import { ContactsResponse } from '@/components/modules/auth/auth.types';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';



export type Member = {
    id: number;
    number: string;
    full_name: string;
    short_name: string;
    role: string;
    role_label: string;
    phone: string;
    email: string | null;
    avatar_url: string | null;
    is_me: boolean;
    last_name: string;
    first_name: string;
    middle_name: string | null;

    status: {
        value: string;
        label: string;
    };

    all_objects: boolean;
    objects: unknown[];
    contacts: ContactsResponse[];
    created_at: string;
};

export type Company = {
    id: number;
    number: string;
    type: string;
    name: string;
    bin: string;
    logo_url: string | null;
    city: string;
    rating: number;
    verification_status: string;
};

export type User = {
    member: Member;
    company: Company;
    side: string;
    permissions: string[];
};

type AuthState = {
    accessToken: string | null;
    hasHydrated: boolean;

    user: User | null;

    setUser: (user: User | null) => void;
    setAccessToken: (token: string) => void;
    setHasHydrated: (value: boolean) => void;
    logout: () => void;
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            accessToken: null,
            hasHydrated: false,
            user: null,

            setUser: (user) => {
                set({ user });
            },


            setAccessToken: (token) => {
                set({ accessToken: token });
            },

            setHasHydrated: (value) => {
                set({ hasHydrated: value });
            },

            logout: () => {
                set({ accessToken: null, user: null });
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