'use client'

import { UpdateProjectRequest } from "@/api/types"
import { useProject } from "../hooks/use-project"
import { useUpdateProject } from "../hooks/use-update-project"
import { ProjectDropdown } from "./project-dropdown-menu"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import { PageHeader } from "@/features/common/page-header"
import { PageTitle } from "@/features/common/page-title"

interface Props {
    id: string
}

export function ProjectHeader({ id }: Props) {
    const { data: response } = useProject(id)

    const { mutate: updateProject } = useUpdateProject()

    const project = response?.data

    if (!project) {
        return (<></>)
    }

    function handleUpdate(payload: UpdateProjectRequest) {
        updateProject({ id: id, payload }, {
            onSuccess: () => toast.success("Projeto atualizado com sucesso!"),
            onError: () => toast.error("Não foi possível atualizar o projeto.")
        })
    }
    
    return (
        // <div className="flex flex-col gap-4 border-b pb-4">
        //     <div className="flex flex-row justify-between align-top">
        //         <div className="flex flex-col gap-2">
        //             <span className="text-xl font-semibold">
        //                 {project.name}
        //             </span>
        //             <span className={cn(
        //                 "font-medium text-muted-foreground",
        //                 !project.description && "invisible"
        //             )}>
        //                 {project.description || "Project description"}
        //             </span>
        //         </div>
        //         <ProjectDropdown 
        //             project={project}
        //             onPin={() => handleUpdate({ "pinned": true })}
        //             onUnpin={() => handleUpdate({ "pinned": false })}
        //             onArchive={() => handleUpdate({ "archived": true })}
        //             onDelete={() => handleUpdate({ "deleted": true })}
        //             variant="secondary"
        //         />
        //     </div>
        // </div>
        <PageHeader>
            <PageTitle 
                title={project.name}
                description={project.description}
            />
            <ProjectDropdown 
                project={project}
                onPin={() => handleUpdate({ "pinned": true })}
                onUnpin={() => handleUpdate({ "pinned": false })}
                onArchive={() => handleUpdate({ "archived": true })}
                onDelete={() => handleUpdate({ "deleted": true })}
                variant="secondary"
            />
        </PageHeader>
    )
}