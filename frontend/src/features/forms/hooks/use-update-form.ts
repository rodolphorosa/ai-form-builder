import { useMutation, useQueryClient } from "@tanstack/react-query";
import { formService } from "../api/form.service";
import { UpdateFormRequest } from "@/api/types";

export function useUpdateForm() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (
            data: {
                id: string,
                payload: UpdateFormRequest
            }
        ) => formService.update(data.id, data.payload),
        
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["forms"] })
        }
    })
}
