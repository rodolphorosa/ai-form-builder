"use client"

import { ColumnDef } from "@tanstack/react-table"
import { useLocale, useTranslations } from "next-intl"
import { FileText, Trash2, Undo2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Empty,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle
} from "@/components/ui/empty"

import { DataTable } from "@/features/common/data-table"
import { Form } from "@/features/forms/types/form"
import { parseUpdateDate } from "@/lib/utils"
import { daysUntilPurge, formatDaysRemaining } from "../utils/retention"

interface Props {
    forms: Form[]
    isLoading: boolean
    isFiltering: boolean
    restoringId?: string
    onRestore: (form: Form) => void
}

export function TrashForms({
    forms,
    isLoading,
    isFiltering,
    restoringId,
    onRestore
}: Props) {
    const locale = useLocale()
    const i18nCommon = useTranslations("Common")

    const columns: ColumnDef<Form>[] = [
        {
            accessorKey: "name",
            header: i18nCommon("name"),
            cell: ({ row }) => {
                const form = row.original

                return (
                    <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/50 text-muted-foreground">
                            <FileText className="size-4" />
                        </div>

                        <div className="flex min-w-0 flex-col gap-0.5">
                            <span className="truncate font-medium">
                                {form.name}
                            </span>

                            <span className="truncate text-xs text-muted-foreground">
                                {i18nCommon("project")}: {form.projectName}
                            </span>
                        </div>
                    </div>
                )
            }
        },
        {
            id: "deleted-at",
            accessorFn: (form) => parseUpdateDate(form.updatedAt, locale),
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
                const form = row.original

                return (
                    <div className="flex justify-end">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={restoringId === form.id}
                            onClick={(event) => {
                                event.stopPropagation()
                                onRestore(form)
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
        return (
            <div className="flex h-28 items-center justify-center rounded-lg border bg-card text-sm text-muted-foreground shadow-sm">
                Carregando...
            </div>
        )
    }

    if (!isFiltering && forms.length === 0) {
        return (
            <Empty className="border bg-card py-16">
                <EmptyHeader>
                    <EmptyMedia variant="icon">
                        <Trash2 />
                    </EmptyMedia>
                    <EmptyTitle>Nenhum formulário na lixeira</EmptyTitle>
                    <EmptyDescription>
                        Formulários excluídos aparecem aqui e podem ser restaurados por 30 dias.
                    </EmptyDescription>
                </EmptyHeader>
            </Empty>
        )
    }

    return (
        <DataTable
            columns={columns}
            data={forms}
            emptyMessage="Nenhum formulário encontrado."
        />
    )
}
