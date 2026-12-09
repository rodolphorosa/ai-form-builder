'use client'

import { DataTable } from "@/features/common/data-table"
import { ColumnDef } from "@tanstack/react-table"
import { useLocale, useTranslations } from "next-intl"
import { Project } from "../types/project"
import { ArchiveIcon, EllipsisIcon, FolderClosedIcon, PencilIcon, PinIcon, PinOffIcon, TrashIcon } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { useProjects } from "../hooks/use-projects"
import { useUpdateProject } from "../hooks/use-update-project"
import { UpdateProjectRequest } from "@/api/types"
import { toast } from "sonner"
import { parseUpdateDate } from "@/lib/utils"

interface Props {
    sortBy?: string
}

export function ProjectsTable({ sortBy }: Props) {
    const i18nCommon = useTranslations("Common")

    const locale = useLocale()

    const { data: response } = useProjects()
    const { mutate: updateProject } = useUpdateProject()

    const projects = response?.data ?? []

    function handleUpdate(project: Project, payload: UpdateProjectRequest) {
        updateProject({ id: project.id, payload }, {
            onSuccess: () => toast.success("Projeto atualizado com sucesso!"),
            onError: () => toast.error("Não foi possível atualizar o projeto.")
        })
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
                            <FolderClosedIcon className="size-4" />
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
                                        size="icon"
                                        variant="ghost"
                                        className="size-8 text-muted-foreground hover:text-foreground"
                                        onClick={(e) => e.stopPropagation()}
                                        onPointerDown={(e) => e.stopPropagation()}
                                    >
                                        <EllipsisIcon className="size-4" />
                                    </Button>
                                }
                            />

                            <DropdownMenuContent
                                align="end"
                                className="w-48"
                            >
                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <PencilIcon className="size-4" />
                                        {i18nCommon("rename")}
                                    </DropdownMenuItem>

                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleUpdate(project, { "pinned": !project.pinned })
                                        }}
                                    >
                                        {project.pinned ? (<PinOffIcon />) : (<PinIcon />)}
                                        {project.pinned ? i18nCommon("unpin") : i18nCommon("pin")}
                                    </DropdownMenuItem>

                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleUpdate(project, { "archived": true })
                                        }}
                                    >
                                        <ArchiveIcon className="size-4" />
                                        {i18nCommon("archive")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleUpdate(project, { "deleted": true })
                                        }}
                                    >
                                        <TrashIcon className="size-4" />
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
        <DataTable columns={columns} data={projects} />
    )
}