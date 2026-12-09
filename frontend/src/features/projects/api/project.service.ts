import { ApiResponse, UpdateProjectRequest } from "../../../api/types"
import { ApiClient } from "../../../api/client"
import { Project } from "../types/project"

const api = new ApiClient()

export const projectService = {
    getById(id: string): Promise<ApiResponse<Project>> {
        return api.get<ApiResponse<Project>>(`/projects/${id}`)
    },

    getAll(): Promise<ApiResponse<Project[]>> {
        return api.get<ApiResponse<Project[]>>("/projects")
    },

    getArchived(): Promise<ApiResponse<Project[]>> {
        return api.get<ApiResponse<Project[]>>("/projects/archived")
    },

    getDeleted(): Promise<ApiResponse<Project[]>> {
        return api.get<ApiResponse<Project[]>>("/projects/deleted")
    },

    create(name: string, description: string | null): Promise<ApiResponse<Project>> {
        return api.post<ApiResponse<Project>>("/projects", { name: name, description: description })
    },

    update(id: string, project: UpdateProjectRequest): Promise<ApiResponse<Project>> {
        return api.patch<ApiResponse<Project>>(`/projects/${id}`, project)
    }
}
