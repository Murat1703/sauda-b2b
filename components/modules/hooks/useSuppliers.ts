'use client';

import { useEffect, useState } from 'react';
import { suppliersApi } from '@/api/suppliers.api';
import type { SupplierFilter, SuppliersResponse, SupplierFilters } from '@/app/(dashboard)/suppliers/suppliers.types';


export function useSuppliers(tab: SupplierFilter, filters: SupplierFilters) {
    const [data, setData] = useState<SuppliersResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        const fetchSuppliers = async () => {
            setIsLoading(true);
            setError('');

            try {
                const response = await suppliersApi.getSuppliers({
                    tab,
                    page: 1,
                    filters,
                    signal: controller.signal,
                });

                if (!controller.signal.aborted) {
                    setData(response);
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
    }, [tab, filters.recommended, filters.category_id, filters.region_id]);

    return { data, isLoading, error };
}