import { useQuery } from "@tanstack/react-query";
import { projectService } from "../api/project.service";

export function useProjects() {
    return useQuery({
        queryKey: ["projects"],
        queryFn: () => projectService.getAll()
    })
}
