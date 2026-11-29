'use client';

import { useEffect, useState } from 'react';
import { suppliersApi } from '@/api/suppliers.api';
import type { SupplierInfo } from '@/app/(dashboard)/suppliers/suppliers.types';

export function useSupplierDrawerInfo(id:number) {
    const [data, setData] = useState<SupplierInfo | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        const fetchSuppliers = async () => {
            setIsLoading(true);
            setError('');

            try {
                const response = await suppliersApi.getSupplier(id);

                if (!controller.signal.aborted) {
                    setData(response.supplier);
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : 'Ошибка загрузки поставщиков'
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchSuppliers();

        return () => controller.abort();
    }, []);

    return { data, isLoading, error };
}
