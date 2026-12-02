export interface FileMetadata {
    name: string
    size: number
    type: string
    lastModified: Date
}

export type FileType = "json" | "image" | "pdf"

export type Orientation = "vertical" | "horizontal"