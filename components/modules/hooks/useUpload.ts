'use client';

import { useMutation } from '@tanstack/react-query';
import { dashboardApi } from '@/api/dashboard.api';

export function useUpload() {
    return useMutation({
        mutationFn: (file: File) =>
            dashboardApi.upload(file),
    });
}