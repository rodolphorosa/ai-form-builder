import { useMutation, useQueryClient } from "@tanstack/react-query"
import { formService } from "../api/form.service"
import { MoveFormParams } from "../types/mutation"

export function useMoveForm() {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: ({ formId, targetId }: MoveFormParams) => 
            formService.update(formId, { "projectId": targetId }),

        onSuccess: (_, { sourceId, targetId }) => {
            console.log(sourceId, targetId)

            // updates sidebar and dashboard
            queryClient.invalidateQueries({ queryKey: ["forms"] })

            // updates the source project page
            queryClient.invalidateQueries({ queryKey: ["projects", sourceId, "forms"] })

            // updated the target project page
            queryClient.invalidateQueries({ queryKey: ["projects", targetId, "forms"]})
        }
    })
}
