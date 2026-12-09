import { useQuery } from "@tanstack/react-query"
import { projectService } from "@/features/projects/api/project.service"

export function useDeletedProjects() {
    return useQuery({
        queryKey: ["projects", "deleted"],
        queryFn: () => projectService.getDeleted()
    })
}
