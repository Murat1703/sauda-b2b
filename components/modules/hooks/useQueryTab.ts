'use client';

import {
    useRouter,
    useSearchParams,
    usePathname,
} from 'next/navigation';

export function useQueryTab<T extends string>(
    defaultTab: T,
    allowedTabs: readonly T[],
    paramName = 'tab',
) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentTab = searchParams.get(paramName);

    const activeTab =
        allowedTabs.find(tab => tab === currentTab) ?? defaultTab;

    const setActiveTab = (value: T) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set(paramName, value);

        router.replace(`${pathname}?${params.toString()}`, {
            scroll: false,
        });
    };

    return { activeTab, setActiveTab };
}