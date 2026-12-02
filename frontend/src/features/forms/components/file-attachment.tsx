'use client'

import { 
    Attachment, 
    AttachmentAction, 
    AttachmentActions, 
    AttachmentContent, 
    AttachmentDescription, 
    AttachmentMedia, 
    AttachmentTitle 
} from "@/components/ui/attachment"
import { FileBraces, X } from "lucide-react"
import { FaRegFilePdf } from "react-icons/fa"
import { formatFileSize } from "../../dialogs/utils"
import { FileMetadata, FileType, Orientation } from "../types/files"
import { FILE_TYPE_LABELS } from "../constants/file-types"

interface Props {
    file: File
    type: FileType
    orientation?: Orientation
    failed?: boolean
    errorMessage?: string
}

export default function FileAttachment({ 
    file, 
    type, 
    orientation, 
    failed, 
    errorMessage 
}: Props) {
    const metadata: FileMetadata = {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: new Date(file.lastModified)
    }

    const preview = type === "image" ? URL.createObjectURL(file) : null

    return (
        <Attachment 
            orientation={orientation ?? "horizontal"} 
            size="default" 
            className="w-full" 
            state={failed ? "error" : "done"}
        >
            <AttachmentMedia variant="image">
                {type === "image" && (
                    <img
                        src={preview!}
                        alt={file?.name}
                        className="rounded-md object-cover"
                    />
                )}
                
                {type === "json" && (
                    <FileBraces className="h-4 w-4 shrink-0" />
                )}
                
                {type === "pdf" && (
                    <FaRegFilePdf className="h-4 w-4 shrink-0" />
                )}
            </AttachmentMedia>
            
            <AttachmentContent>
                <AttachmentTitle>{metadata.name}</AttachmentTitle>
                
                <AttachmentDescription>
                    { failed ? (
                        errorMessage ?? "Could not processs uploaded file"
                    ): (
                        `${FILE_TYPE_LABELS[metadata.type]} · ${formatFileSize(metadata.size)}`
                    )}
                </AttachmentDescription>
            </AttachmentContent>
            
            <AttachmentActions>
                <AttachmentAction>
                    <X className="h-4 w-4 shrink-0"/>
                </AttachmentAction>
            </AttachmentActions>
        </Attachment>
    )
}
