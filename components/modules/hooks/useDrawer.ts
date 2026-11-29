'use client';

import {
    useRouter,
    usePathname,
    useSearchParams
} from 'next/navigation';

export function useDrawer(paramName = 'id') {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const rawId = searchParams.get(paramName);
    const parsedId = Number(rawId);

    const id = Number.isSafeInteger(parsedId) && parsedId > 0
        ? parsedId
        : null;

    const isOpen = id !== null;

    const open = (id: number) => {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.set(paramName, String(id));

        router.push(`${pathname}?${params.toString()}`, {
            scroll: false
        });
    };

    const close = () => {
        const params = new URLSearchParams(
            searchParams.toString()
        );

        params.delete(paramName);

        const query = params.toString();

        router.replace(
            query ? `${pathname}?${query}` : pathname,
            { scroll: false }
        );
    };

    return {
        id,
        isOpen,
        open,
        close
    };
}