'use client';

import { useState } from 'react';
import { authApi } from '@/components/modules/auth/api/auth.api';
import { useAuthStore } from '@/stores/useAuthStore';
import { getApiError } from '@/components/shared/api/errrors';

import type { Contacts } from '../auth/auth.types';

export function useProfileContacts() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const setUser = useAuthStore(state => state.setUser);

    const addContact = async (
        payload: Contacts
    ) => {
        setIsLoading(true);
        setError('');

        try {
            await authApi.addContact(payload);

            const updatedUser = await authApi.getMe();
            setUser(updatedUser);

            return updatedUser;

        } catch (err) {
            setError(getApiError(err));

            throw err;

        } finally {
            setIsLoading(false);
        }
    };

    const updateContact = async(id:number, payload: Contacts ) =>{
        setIsLoading(true);
        setError('');

        try {
            await authApi.updateContact(id, payload);

            const updatedUser = await authApi.getMe();
            setUser(updatedUser);

            return updatedUser;

        } catch (err) {
            setError(getApiError(err));

            throw err;

        } finally {
            setIsLoading(false);
        }
    };

    const deleteContact = async(id: number) => {
        setIsLoading(true);
        setError("");
        try{
            await authApi.deleteContact(id);

            const updatedUser = await authApi.getMe();
            setUser(updatedUser);
            return updatedUser;

        }catch (err) {
            setError(getApiError(err));

            throw err;

        } finally {
            setIsLoading(false);
        }
    };


    return {
        addContact,
        deleteContact,
        updateContact,
        isLoading,
        error
    };
}