'use client'

import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuPortal, DropdownMenuSubContent, DropdownMenuSeparator, DropdownMenuLabel } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { EllipsisVertical, Pencil, FolderInput, FolderPlus, FolderSearch, FolderOpen, Download, FileBraces, Pin, Archive, Copy, Trash, PinOff } from "lucide-react"
import { FaRegFilePdf } from "react-icons/fa"
import { useTranslations } from "next-intl"
import { Form, FormUpdateAction, MoveAction, Project } from "@/features/forms/types/form"
import RenameForm from "@/features/forms/components/rename-form"
import { useState } from "react"
import CreateProject from "@/features/projects/components/create-project"

interface Props {
    form: Form,
    projects: Project[]
    onMove: (action: MoveAction) => void
    onExport: (form: Form, format: "pdf" | "json") => void
    onPin: (form: Form) => void
    onUnpin: (form: Form) => void
    onArchive: (form: Form) => void
    onDuplicate: (form: Form) => void
    onDelete: (form: Form) => void
    className?: string
}

export const FormDropdown = ({
    form,
    projects,
    onMove,
    onExport,
    onPin,
    onUnpin,
    onArchive,
    onDuplicate,
    onDelete,
    className
}: Props) => {
    const common = useTranslations("Common")
    const formsi18n = useTranslations("Forms")

    const [renameOpen, setRenameOpen] = useState(false)
    const [createProjectOpen, setCreateProjectOpen] = useState(false)

    return (
        <div
            onClick={(e) => e.stopPropagation()}
        >
            <DropdownMenu>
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
                                // e.preventDefault()
                                // onRename(form)
                                setRenameOpen(true)
                            }}
                        >
                            <Pencil className="h-4 w-4" />
                            <div className="text-sm font-medium truncate">
                                {common("rename")}
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuGroup>
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger>
                                <FolderInput />
                                <div className="text-sm font-medium truncate">
                                    {formsi18n("move to project")}
                                </div>
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuSubContent>
                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            // e.preventDefault()
                                            // onMove({ type: "create", form: form })
                                            setCreateProjectOpen(true)
                                        }}
                                    >
                                        <FolderPlus className="h-4 w-4 shrink-0" />
                                        <div className="text-sm font-medium truncate">
                                            {formsi18n("new project")}
                                        </div>
                                    </DropdownMenuItem>
                                    {projects && projects.length > 0 && (
                                        <>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    onMove({ type: "search", form: form })
                                                }}
                                            >
                                                <FolderSearch className="h-4 w-4 shrink-0" />
                                                <div className="text-sm font-medium truncate">
                                                    {formsi18n("search projects")}
                                                </div>
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuLabel>
                                                {common("recent")}
                                            </DropdownMenuLabel>
                                        </>
                                    )}
                                    {projects?.filter(project => project.id !== form.projectId ).slice(0, 3).map(project => {
                                        return (
                                            <DropdownMenuItem 
                                                key={project.id}
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    onMove({ 
                                                        type: "project", 
                                                        form: form, 
                                                        project: project 
                                                    })
                                                }}
                                            >
                                                <FolderOpen className="h-4 w-4 shrink-0" />
                                                <div className="text-sm font-medium truncate">
                                                    {project.name}
                                                </div>
                                            </DropdownMenuItem>
                                        )
                                    })}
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
                                    {common("export")}
                                </div>
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuSubContent>
                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            e.preventDefault()
                                            onExport(form, "pdf")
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
                                            onExport(form, "json")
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
                                form?.pinned ? onUnpin(form) : onPin(form)
                            }}
                        >
                            {form?.pinned && (
                                <PinOff />
                            )}
                            {!form?.pinned && (
                                <Pin />
                            )}
                            <div className="text-sm font-medium truncate">
                                {form?.pinned ? common("unpin") : common("pin")}
                            </div>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={(e) => {
                                e.preventDefault()
                                onArchive(form)
                            }}
                        >
                            <Archive />
                            <div className="text-sm font-medium truncate">
                                {common("archive")}
                            </div>
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={(e) => {
                                e.preventDefault()
                                onDuplicate(form)
                            }}
                        >
                            <Copy className="h-4 w-4 shrink-0" />
                            <div className="text-sm font-medium truncate">
                                {common("duplicate")}
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                        <DropdownMenuItem 
                            variant="destructive"
                            onClick={(e) => {
                                e.preventDefault()
                                onDelete(form)
                            }}
                        >
                            <Trash />
                            <div className="text-sm font-medium truncate">
                                {common("delete")}
                            </div>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>

            <RenameForm form={form} open={renameOpen} onOpenChange={setRenameOpen} />

            <CreateProject open={createProjectOpen} onOpenChange={setCreateProjectOpen} />
        </div>
    )
}