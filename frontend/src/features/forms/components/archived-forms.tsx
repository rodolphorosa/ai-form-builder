"use client"

import { ColumnDef } from "@tanstack/react-table"
import { useLocale, useTranslations } from "next-intl"
import { ArchiveX, Ellipsis, FileArchive, Trash } from "lucide-react"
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

import { useWorkspace } from "@/contexts/workspace-context"
import { Form } from "@/features/forms/types/form"
import { parseUpdateDate } from "@/lib/utils"
import useForms from "@/features/forms/hooks/use-forms-v1"
import { useRouter } from "@/i18n/navigation"
import { DataTable } from "@/features/common/data-table"

function ArchivedForms() {
    const locale = useLocale()
    const i18nCommon = useTranslations("Common")

    const { unarchiveForm, deleteForm } = useForms()

    const {
        archivedForms,
        refreshArchivedForms,
        refreshForms
    } = useWorkspace()

    const router = useRouter()

    const refreshLists = async () => {
        await Promise.all([
            refreshArchivedForms(),
            refreshForms()
        ])
    }

    const handleUnarchive = async (form: Form) => {
        try {
            await unarchiveForm(form)
            await refreshLists()

            toast.success("Formulário desarquivado com sucesso!")
        } catch (error) {
            console.error(error)
            toast.error("Não foi possível desarquivar o formulário.")
        }
    }

    const handleDelete = async (form: Form) => {
        try {
            await deleteForm(form)
            await refreshLists()

            toast.success("Formulário movido para a lixeira!")
        } catch (error) {
            console.error(error)
            toast.error("Não foi possível excluir o formulário.")
        }
    }

    const columns: ColumnDef<Form>[] = [
        {
            accessorKey: "name",
            header: i18nCommon("name"),
            cell: ({ row }) => {
                const form = row.original

                return (
                    <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/50 text-muted-foreground">
                            <FileArchive className="size-4" />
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
            id: "updated-at",
            accessorFn: (form) =>
                parseUpdateDate(form.updatedAt, locale),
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
                const form = row.original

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
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleUnarchive(form)
                                        }}
                                    >
                                        <ArchiveX className="size-4" />
                                        {i18nCommon("unarchive")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleDelete(form)
                                        }}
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
            data={archivedForms}
            onRowClick={(form) => router.push(`/forms/${form.id}`)}
        />
    )
}

export default ArchivedForms
