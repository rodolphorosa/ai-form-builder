import { formService } from "@/features/forms/api/form.service";
import { useQuery } from "@tanstack/react-query";

export function useGetForms(id: string) {
    return useQuery({
        queryKey: ['projects', id, 'forms'],
        queryFn: () => formService.getByProject(id)
    })
}