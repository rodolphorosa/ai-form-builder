import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectService } from "../api/project.service";

export function useCreateProject() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (
            data: {
                name: string,
                description: string | null
            }
        ) => projectService.create(data.name, data.description),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projects"] })
        }
    })
}
