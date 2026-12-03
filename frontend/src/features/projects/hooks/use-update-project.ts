import { UpdateProjectRequest } from "@/api/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { projectService } from "../api/project.service";

export function useUpdateProject() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data: {
            id: string,
            payload: UpdateProjectRequest
        }) => projectService.update(data.id, data.payload),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projects"] })
        }
    })
}
