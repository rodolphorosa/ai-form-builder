'use client'

import { 
    DropdownMenu, 
    DropdownMenuTrigger, 
    DropdownMenuContent, 
    DropdownMenuGroup, 
    DropdownMenuItem, 
    DropdownMenuSub, 
    DropdownMenuSubTrigger, 
    DropdownMenuPortal, 
    DropdownMenuSubContent, 
    DropdownMenuSeparator, 
    DropdownMenuLabel 
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { 
    EllipsisVertical, 
    Pencil, 
    FolderInput, 
    FolderPlus, 
    FolderSearch, 
    FolderOpen, 
    Download, 
    FileBraces, 
    Pin, 
    Archive, 
    Copy, 
    Trash, 
    PinOff 
} from "lucide-react"
import { FaRegFilePdf } from "react-icons/fa"
import { useTranslations } from "next-intl"
import { Form } from "@/features/forms/types/form"
import { RenameForm } from "@/features/forms/components/rename-form"
import { useState } from "react"
import { CreateProject } from "@/features/projects/components/create-project"
import { DeleteForm } from "./delete-form"
import { Project } from "@/features/projects/types/project"

interface Props {
    form: Form,
    projects: Project[]
    onMove: (project: Project) => void
    onExport: (format: "pdf" | "json") => void
    onPin: () => void
    onUnpin: () => void
    onArchive: () => void
    onDuplicate: () => void
    onDelete: () => void
    className?: string
    onOpenChange?: (open: boolean) => void
}

export function FormDropdown({
    form,
    projects,
    onMove,
    onExport,
    onPin,
    onUnpin,
    onArchive,
    onDuplicate,
    onDelete,
    className,
    onOpenChange
}: Props) {
    const i18nCommon = useTranslations("Common")
    const i18nForms = useTranslations("Forms")

    const [renameOpen, setRenameOpen] = useState(false)
    const [createProjectOpen, setCreateProjectOpen] = useState(false)
    const [deleteOpen, setDeleteOpen] = useState(false)

    return (
        <div
            onClick={(e) => e.stopPropagation()}
        >
            <DropdownMenu onOpenChange={onOpenChange}>
                <DropdownMenuTrigger render={(
                    <Button 
                        size="xs" 
                        variant="ghost" 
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
                                setRenameOpen(true)
                            }}
                        >
                            <Pencil className="h-4 w-4" />
                            <div className="text-sm font-medium truncate">
                                {i18nCommon("rename")}
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuGroup>
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger>
                                <FolderInput />
                                <div className="text-sm font-medium truncate">
                                    {i18nForms("move to project")}
                                </div>
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuSubContent>
                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            setCreateProjectOpen(true)
                                        }}
                                    >
                                        <FolderPlus 
                                            className="h-4 w-4 shrink-0" 
                                        />
                                        <div 
                                            className="
                                                text-sm 
                                                font-medium 
                                                truncate
                                            "
                                        >
                                            {i18nForms("new project")}
                                        </div>
                                    </DropdownMenuItem>
                                    {projects && projects.length > 0 && (
                                        <>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                }}
                                                disabled
                                            >
                                                <FolderSearch 
                                                    className="
                                                        h-4 
                                                        w-4 
                                                        shrink-0
                                                    " 
                                                />
                                                <div 
                                                    className="
                                                        text-sm 
                                                        font-medium 
                                                        truncate
                                                    "
                                                >
                                                    {i18nForms("search projects")}
                                                </div>
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuLabel>
                                                {i18nCommon("recent")}
                                            </DropdownMenuLabel>
                                        </>
                                    )}
                                    {projects?.
                                        filter(
                                            project => 
                                                project.id !== form.projectId
                                        )
                                        .slice(0, 3)
                                        .map(project => {
                                            return (
                                                <DropdownMenuItem 
                                                    key={project.id}
                                                    onClick={
                                                        (e) => onMove(project)
                                                    }
                                                >
                                                    <FolderOpen 
                                                        className="
                                                            h-4 
                                                            w-4 
                                                            shrink-0
                                                        "
                                                    />
                                                    <div 
                                                        className="
                                                            text-sm 
                                                            font-medium 
                                                            truncate
                                                        "
                                                    >
                                                        {project.name}
                                                    </div>
                                                </DropdownMenuItem>
                                            )
                                        })
                                    }
                                </DropdownMenuSubContent>
                            </DropdownMenuPortal>
                        </DropdownMenuSub>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger>
                                <Download className="h-4 w-4 shrink-0" />
                                <div className="text-sm font-medium truncate">
                                    {i18nCommon("export")}
                                </div>
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuSubContent>
                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            e.preventDefault()
                                            onExport("pdf")
                                        }}
                                    >
                                        <FaRegFilePdf className="h-4 w-4 shrink-0" />
                                        <div className="text-sm font-medium truncate">
                                            PDF
                                        </div>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            e.preventDefault()
                                            onExport("json")
                                        }}
                                    >
                                        <FileBraces className="h-4 w-4 shrink-0" />
                                        <div className="text-sm font-medium truncate">
                                            JSON
                                        </div>
                                    </DropdownMenuItem>
                                </DropdownMenuSubContent>
                            </DropdownMenuPortal>
                        </DropdownMenuSub>
                    </DropdownMenuGroup>
                    <DropdownMenuGroup>
                        <DropdownMenuItem
                            onClick={(e) => {
                                e.preventDefault()
                                form?.pinned ? onUnpin() : onPin()
                            }}
                        >
                            {form?.pinned && (
                                <PinOff />
                            )}
                            {!form?.pinned && (
                                <Pin />
                            )}
                            <div className="text-sm font-medium truncate">
                                {form?.pinned ? i18nCommon("unpin") : i18nCommon("pin")}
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
                        <DropdownMenuItem
                            onClick={(e) => {
                                e.preventDefault()
                                onDuplicate()
                            }}
                        >
                            <Copy className="h-4 w-4 shrink-0" />
                            <div className="text-sm font-medium truncate">
                                {i18nCommon("duplicate")}
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem 
                            variant="destructive"
                            onClick={(e) => {
                                e.preventDefault()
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

            <RenameForm 
                form={form} 
                open={renameOpen} 
                onOpenChange={setRenameOpen} 
            />

            <CreateProject 
                open={createProjectOpen} 
                onOpenChange={setCreateProjectOpen} 
                onCreate={(project) => onMove(project)}
            />

            <DeleteForm 
                form={form}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
                onDelete={onDelete}
            />
        </div>
    )
}
