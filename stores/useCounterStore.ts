import { create } from 'zustand';
import type { Counters } from '@/components/modules/types/counter.types';

type CountersState = {
    counters: Counters | null;
    setCounters: (counters: Counters) => void;
    resetCounters: () => void;
};

export const useCountersStore = create<CountersState>()(
    (set) => ({
        counters: null,
        setCounters: (counters) => set({ counters }),
        resetCounters: () => set({ counters: null })
    })
);