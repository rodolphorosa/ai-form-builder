import { useMutation, useQueryClient } from "@tanstack/react-query";
import { formService } from "../api/form.service";

export function useDuplicateForm() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (
            data: { id: string }
        ) => formService.duplicate(data.id),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["forms"] })
        }
    })
}
