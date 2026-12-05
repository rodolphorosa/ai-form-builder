
'use client'

import { useState } from "react"

import { Project } from "@/features/forms/types/form"
import { Link, usePathname } from "@/i18n/navigation"
import { FolderClosedIcon, PinIcon, PinOffIcon } from "lucide-react"
import { MarqueeText } from "../../common/marquee-text"
import { ProjectDropdown } from "@/features/projects/components/project-dropdown-menu"
import { cn } from "@/lib/utils"
import { useUpdateProject } from "@/features/projects/hooks/use-update-project"
import { UpdateProjectRequest } from "@/api/types"
import { toast } from "sonner"

interface Props {
    project: Project
}

export function SidebarProjectItem({ project }: Props) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    const PinComponent = project.pinned ? PinOffIcon : PinIcon

    const pathname = usePathname()
    const isActive = pathname === `/projects/${project.id}`

    const { mutate: updateProject } = useUpdateProject()

    function handleUpdate(payload: UpdateProjectRequest) {
        updateProject({ id: project.id, payload }, {
            onSuccess: () => toast.success("Projeto atualizado com sucesso!"),
            onError: () => toast.error("Não foi possível atualizar o projeto.")
        })
    }

    return (
        <div
            className={cn(
                "group/project relative flex w-full min-w-0 items-center rounded-lg",
                "cursor-pointer hover:bg-muted",
                (isActive || isDropdownOpen) && "bg-muted"
            )}
        >
            <Link
                href={`/projects/${project.id}`}
                className={cn(
                    "flex min-w-0 transition-[padding-right] duration-200",
                    (isDropdownOpen
                        ? "pr-12"
                        : "group-hover/project:pr-12")
                )}
            >
                <div
                    className="
                        flex 
                        w-full 
                        min-w-0 
                        items-center 
                        gap-2 
                        truncate 
                        py-2 
                        pl-2 
                        pr-2
                    "
                >
                    <FolderClosedIcon className="h-4 w-4 shrink-0" />
                    <MarqueeText>
                        {project.name}
                    </MarqueeText>
                </div>
            </Link>

            <div
                className={cn(
                    "absolute right-1 z-10 flex items-center bg-muted rounded-md",
                    "transition-opacity",
                    isDropdownOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none group-hover/project:opacity-100 group-hover/project:pointer-events-auto"
                )}
            >
                <PinComponent
                    className="
                        mx-1 
                        h-3 
                        w-3 
                        shrink-0 
                        rotate-30 
                        text-muted-foreground 
                        cursor-pointer 
                    "
                    onClick={(e) => {
                        e.preventDefault()
                    }}
                />

                <ProjectDropdown
                    project={project}
                    onPin={() => handleUpdate({ "pinned": true })}
                    onUnpin={() => handleUpdate({ "pinned": false })}
                    onArchive={() => handleUpdate({ "archived": true })}
                    onDelete={() => handleUpdate({ "deleted": true })}
                    className="text-muted-foreground hover:text-foreground"
                    onOpenChange={setIsDropdownOpen}
                />
            </div>
        </div>
    )
}
