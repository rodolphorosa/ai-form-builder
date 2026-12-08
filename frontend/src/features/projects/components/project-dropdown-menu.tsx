'use client'

import { 
    DropdownMenu, 
    DropdownMenuTrigger, 
    DropdownMenuContent, 
    DropdownMenuGroup, 
    DropdownMenuItem, 
    DropdownMenuSeparator 
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { 
    EllipsisVertical, 
    Pencil, 
    Pin, 
    Archive, 
    Trash, 
    PinOff 
} from "lucide-react"
import { useTranslations } from "next-intl"
import { Project } from "@/features/forms/types/form"
import { RenameProject } from "./rename-project"
import { useState } from "react"
import { DeleteProject } from "./delete-project"

interface Props {
    project: Project
    onPin: () => void
    onUnpin: () => void
    onArchive: () => void
    onDelete: () => void
    variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link"
    className?: string
    onOpenChange?: (open: boolean) => void
}

export function ProjectDropdown({
    project,
    onPin,
    onUnpin,
    onArchive,
    onDelete,
    variant,
    className,
    onOpenChange
}: Props) {
    const i18nCommon = useTranslations("Common")

    const [renameOpen, setRenameOpen] = useState(false)
    const [deleteOpen, setDeleteOpen] = useState(false)

    return (
        <div
            onClick={(e) => e.stopPropagation()}
        >
            <DropdownMenu onOpenChange={onOpenChange}>
                <DropdownMenuTrigger render={(
                    <Button 
                        size="xs" 
                        variant={variant ?? "ghost"}
                        onClick={(e) => e.preventDefault()}
                        className={className}
                    >
                        <EllipsisVertical className="h-4 w-4" />
                    </Button>
                )} />
                <DropdownMenuContent className="w-fit">
                    <DropdownMenuGroup>
                        <DropdownMenuItem
                            onClick={(e) => {
                                e.preventDefault()
                                setRenameOpen(true)
                            }}
                        >
                            <Pencil className="h-4 w-4" />
                            <div className="text-sm font-medium truncate">
                                {i18nCommon("rename")}
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem
                            onClick={(e) => {
                                e.preventDefault()
                                project?.pinned ? onUnpin() : onPin()
                            }}
                        >
                            {project?.pinned && (
                                <PinOff />
                            )}
                            {!project?.pinned && (
                                <Pin />
                            )}
                            <div className="text-sm font-medium truncate">
                                {project?.pinned ? i18nCommon("unpin") : i18nCommon("pin")}
                            </div>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={(e) => {
                                e.preventDefault()
                                onArchive()
                            }}
                        >
                            <Archive />
                            <div className="text-sm font-medium truncate">
                                {i18nCommon("archive")}
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem 
                            variant="destructive"
                            onClick={(e) => {
                                e.preventDefault()
                                // onDelete()
                                setDeleteOpen(true)
                            }}
                        >
                            <Trash />
                            <div className="text-sm font-medium truncate">
                                {i18nCommon("delete")}
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>

            <RenameProject 
                project={project} 
                open={renameOpen} 
                onOpenChange={setRenameOpen} 
            />

            <DeleteProject 
                project={project}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                onDelete={onDelete}
            />
        </div>
    )
}
