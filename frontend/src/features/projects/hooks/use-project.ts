import { useQuery, useQueryClient } from "@tanstack/react-query"
import { projectService } from "../api/project.service"

export function useProject(id: string) {
    return useQuery({
        queryKey: ['projects', id],
        queryFn: () => projectService.getById(id)
    })
}
