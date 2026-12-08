export interface Project {
    id: string
    name: string
    description?: string
    createdAt: number
    updatedAt: number
    pinned: boolean
    archived: boolean
    deleted: boolean
    formCount: number
}