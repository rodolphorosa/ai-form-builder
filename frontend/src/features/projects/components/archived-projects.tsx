"use client"

import { useCallback, useEffect, useState } from "react"
import { ColumnDef } from "@tanstack/react-table"
import { useLocale, useTranslations } from "next-intl"
import { ArchiveX, Ellipsis, FolderArchive, Trash } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"

import { parseUpdateDate } from "@/lib/utils"
import { projectService } from "@/features/projects/api/project.service"
import useProjects from "@/features/projects/hooks/use-projects-v1"
import { Project } from "../types/project"
import { DataTable } from "../../common/data-table"

function ArchivedProjects() {
    const locale = useLocale()
    const i18nCommon = useTranslations("Common")

    const { unarchiveProject, deleteProject } = useProjects()

    const [projects, setProjects] = useState<Project[]>([])

    const getProjects = useCallback(async () => {
        try {
            const response = await projectService.getArchived()
            setProjects(response.data)
        } catch (error) {
            console.error(error)
        }
    }, [])

    useEffect(() => {
        getProjects()
    }, [getProjects])

    const handleUnarchive = async (project: Project) => {
        try {
            await unarchiveProject(project)
            await getProjects()
            toast.success("Projeto desarquivado com sucesso!")
        } catch (error) {
            console.error(error)
            toast.error("Não foi possível desarquivar o projeto.")
        }
    }

    const handleDelete = async (project: Project) => {
        try {
            await deleteProject(project)
            await getProjects()
            toast.success("Projeto movido para a lixeira!")
        } catch (error) {
            console.error(error)
            toast.error("Não foi possível excluir o projeto.")
        }
    }

    const columns: ColumnDef<Project>[] = [
        {
            accessorKey: "name",
            header: i18nCommon("name"),
            cell: ({ row }) => {
                const project = row.original
                const formCount = project.formCount || 0

                return (
                    <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/50 text-muted-foreground">
                            <FolderArchive className="size-4" />
                        </div>

                        <div className="flex min-w-0 flex-col gap-0.5">
                            <span className="truncate font-medium">
                                {project.name}
                            </span>

                            <span className="text-xs text-muted-foreground">
                                {formCount
                                    ? `${formCount} ${
                                        formCount > 1
                                            ? i18nCommon("forms")
                                            : i18nCommon("form")
                                    }`
                                    : "Sem formulários"
                                }
                            </span>
                        </div>
                    </div>
                )
            }
        },
        {
            id: "updated-at",
            accessorFn: (project) =>
                parseUpdateDate(project.updatedAt, locale),
            header: i18nCommon("updated"),
            cell: ({ getValue }) => (
                <span className="text-muted-foreground">
                    {getValue<string>()}
                </span>
            )
        },
        {
            id: "actions",
            header: "",
            cell: ({ row }) => {
                const project = row.original

                return (
                    <div className="flex justify-end">
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8 text-muted-foreground hover:text-foreground"
                                        onClick={(e) => e.stopPropagation()}
                                        onPointerDown={(e) => e.stopPropagation()}
                                    >
                                        <Ellipsis className="size-4" />
                                    </Button>
                                }
                            />

                            <DropdownMenuContent
                                align="end"
                                className="w-48"
                            >
                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        onClick={() => handleUnarchive(project)}
                                    >
                                        <ArchiveX className="size-4" />
                                        {i18nCommon("unarchive")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={() => handleDelete(project)}
                                    >
                                        <Trash className="size-4" />
                                        {i18nCommon("delete")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                )
            }
        }
    ]

    return (
        <DataTable
            columns={columns}
            data={projects}
        />
    )
}

export default ArchivedProjects
