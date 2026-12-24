import { objectsApi } from "@/api/objects.api";
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { ObjectsParams, AddObjectParams } from "../types/objects.type";

export function useObjects (params?: ObjectsParams  ) {
    const objects =  useQuery({
        queryKey: ['objects', 'list', params],

        queryFn: ({ signal }) =>
            objectsApi.getObjects(signal, params),

        placeholderData: keepPreviousData,
        staleTime: 30_000,
    });
    return {objects}
}

export function useObjectItem(id:number){
    const objectItem =  useQuery({
        queryKey: ['object', 'details', id],

        queryFn: ({ signal }) =>
            objectsApi.getObject(id,signal),

        staleTime: 30_000,
    });
    return {objectItem}
}

export function useAddObject(){
    const queryClient = useQueryClient();

    const addObject = useMutation({
        mutationFn: (params: AddObjectParams) =>
            objectsApi.addObject(params),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['objects'],
            });
        }
    })

    return { addObject };
}

export function useEditObject(){
    const queryClient = useQueryClient();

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

    return { editObject };
}

export function useObjectMembers(id:number){
    const members = useQuery({
        queryKey: ['objects', 'object member', id],

        queryFn: ({ signal }) => {
            if (id === null) {
                throw new Error('Не указан ID объекта');
            }

            return objectsApi.getObjectMembers(id, signal);
        },

        enabled: id !== null,

        staleTime: 60_000,
    });
    return {members}
}