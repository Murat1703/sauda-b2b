import { objectsApi } from "@/api/objects.api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ObjectsParams, AddObjectParams } from "../types/objects.type";

export function useObjects (id:number | null = null, params?: ObjectsParams  ) {

    const queryClient = useQueryClient();

    const objects =  useQuery({
        queryKey: ['objects', 'list', params],

        queryFn: ({ signal }) =>
            objectsApi.getObjects(signal, params),

        staleTime: 30_000,
    });

    const getObjectItem = useMutation({
        mutationFn: (id:number) =>
            objectsApi.getObject(id),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['objects'],
            });
        }
    })

    const addObject = useMutation({
        mutationFn: (params: AddObjectParams) =>
            objectsApi.addObject(params),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['objects'],
            });
        }
    })

    const editObject = useMutation({
        mutationKey: ['objects', 'edit'],

        mutationFn: ({
            id,
            params
        }: {
            id: number;
            params: AddObjectParams;
        }) => objectsApi.editObject(id, params),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['objects']
            });
        }
    });

    const members = useQuery({
        queryKey: ['objects', 'object member', id],

        queryFn: ({ signal }) => {
            if (id === null) {
                throw new Error('Не указан ID поставщика');
            }

            return objectsApi.getObjectMembers(id, signal);
        },

        enabled: id !== null,

        staleTime: 60_000,
    });

    return {objects, addObject, editObject, members, getObjectItem}
}