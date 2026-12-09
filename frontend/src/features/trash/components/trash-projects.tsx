"use client"

import { ColumnDef } from "@tanstack/react-table"
import { useLocale, useTranslations } from "next-intl"
import { Folder, Trash2, Undo2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle
} from "@/components/ui/empty"

import { DataTable } from "@/features/common/data-table"
import { Project } from "@/features/projects/types/project"
import { parseUpdateDate } from "@/lib/utils"
import { daysUntilPurge, formatDaysRemaining } from "../utils/retention"

interface Props {
    projects: Project[]
    isLoading: boolean
    isFiltering: boolean
    restoringId?: string
    onRestore: (project: Project) => void
}

export function TrashProjects({
    projects,
    isLoading,
    isFiltering,
    restoringId,
    onRestore
}: Props) {
    const locale = useLocale()
    const i18nCommon = useTranslations("Common")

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
                            <Folder className="size-4" />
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
            id: "deleted-at",
            accessorFn: (project) => parseUpdateDate(project.updatedAt, locale),
            header: "Excluído",
            cell: ({ getValue }) => (
                <span className="text-muted-foreground">
                    {getValue<string>()}
                </span>
            )
        },
        {
            id: "expires",
            header: "Expira em",
            cell: ({ row }) => {
                const days = daysUntilPurge(row.original.updatedAt)

                return (
                    <span className={days <= 3 ? "text-destructive" : "text-muted-foreground"}>
                        {formatDaysRemaining(days)}
                    </span>
                )
            }
        },
        {
            id: "actions",
            header: "",
            cell: ({ row }) => {
                const project = row.original

                return (
                    <div className="flex justify-end">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={restoringId === project.id}
                            onClick={(event) => {
                                event.stopPropagation()
                                onRestore(project)
                            }}
                        >
                            <Undo2 />
                            {i18nCommon("restore")}
                        </Button>
                    </div>
                )
            }
        }
    ]

    if (isLoading) {
        return <TrashLoading />
    }

    if (!isFiltering && projects.length === 0) {
        return (
            <Empty className="border bg-card py-16">
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <Trash2 />
                    </EmptyMedia>
                    <EmptyTitle>Nenhum projeto na lixeira</EmptyTitle>
                    <EmptyDescription>
                        Projetos excluídos aparecem aqui e podem ser restaurados por 30 dias.
                    </EmptyDescription>
                </EmptyHeader>
            </Empty>
        )
    }

    return (
        <DataTable
            columns={columns}
            data={projects}
            emptyMessage="Nenhum projeto encontrado."
        />
    )
}

function TrashLoading() {
    return (
        <div className="flex h-28 items-center justify-center rounded-lg border bg-card text-sm text-muted-foreground shadow-sm">
            Carregando...
        </div>
    )
}
