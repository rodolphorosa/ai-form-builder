import { useQuery } from "@tanstack/react-query"
import { formService } from "@/features/forms/api/form.service"

export function useDeletedForms() {
    return useQuery({
        queryKey: ["forms", "deleted"],
        queryFn: () => formService.getDeleted()
    })
}
