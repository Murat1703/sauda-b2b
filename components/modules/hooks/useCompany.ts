import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { companyApi } from "@/api/company.api";
import { CompanyForm } from "@/app/(dashboard)/company/_components/CompanyPageContent/CompanyPageContent";

export function useCompany () {
    const company =  useQuery({
        queryKey: ['company', 'info'],

        queryFn: ({ signal }) =>
            companyApi.getCompany(signal),

        staleTime: 30_000,
    });
    return {company}
}

export function useEditCompany () {
    const queryClient = useQueryClient();

    const editCompany = useMutation({
        mutationKey: ['company', 'edit'],

        mutationFn: ({ params }: {
            params: CompanyForm;
        }) => companyApi.editCompany( params),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['company']
            });
        }
    });

    return { editCompany };

}