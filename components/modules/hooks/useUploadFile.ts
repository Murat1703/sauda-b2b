import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadApi } from "@/api/upload.api";

export function useUploadFile(){

    const queryClient = useQueryClient();

    const addFile = useMutation({

        mutationKey: ['files', 'upload'],

        mutationFn: (file: File) =>
            uploadApi.uploadFile(file),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['files'],
            });
        },
    });

    return {addFile}
}