import { api } from '@/components/shared/api/client';
import type { DictionariesResponse } from '@/components/modules/types/dictionaries.type';

export const dictionariesApi = {

    async getDictionaries(signal?: AbortSignal ){
        const response = await api.get<DictionariesResponse>(
            `/procurement/dictionaries/`,
            {signal}
        );
        return response.data;
    },

}
