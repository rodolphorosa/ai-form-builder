'use client'

import { DataTable } from "@/features/common/data-table"
import { useGetForms } from "../hooks/use-get-forms"
import { ColumnDef } from "@tanstack/react-table"
import { Form } from "@/features/forms/types/form"
import { useLocale, useTranslations } from "next-intl"
import { ArchiveXIcon, FileArchiveIcon } from "lucide-react"
import { parseUpdateDate } from "@/lib/utils"
import { ArchiveIcon, EllipsisIcon, FolderClosedIcon, PencilIcon, PinIcon, PinOffIcon, TrashIcon } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { useUpdateForm } from "@/features/forms/hooks/use-update-form"
import { UpdateFormRequest } from "@/api/types"
import { update } from "lodash"
import { toast } from "sonner"

interface Props {
    projectId: string
    sortBy?: string
}

export function FormsTable({ projectId, sortBy}: Props) {
    const { data: response } = useGetForms(projectId)
    const forms = response?.data ?? []

    const { mutate: updateForm } = useUpdateForm()

    const locale = useLocale()
    const i18nCommon = useTranslations("Common")

    function handleUpdate(form: Form, payload: UpdateFormRequest) {
        updateForm({ id: form.id, payload }, {
            onSuccess: () => toast.success("Formulário atualizado com sucesso!"),
            onError: () => toast.error("Não foi possível atualizar o formulário.")
        })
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
                            <FileArchiveIcon className="size-4" />
                        </div>

                        <div className="flex min-w-0 flex-col gap-0.5">
                            <span className="truncate font-medium">
                                {form.name}
                            </span>

                            <span className="truncate text-xs text-muted-foreground">
                                {form.description}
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
                                            handleUpdate(form, { "pinned": !form.pinned })
                                        }}
                                    >
                                        {form.pinned ? (<PinOffIcon />) : (<PinIcon />)}
                                        {form.pinned ? i18nCommon("unpin") : i18nCommon("pin")}
                                    </DropdownMenuItem>
                                    
                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleUpdate(form, { "archived": true })
                                        }}
                                    >
                                        <ArchiveXIcon className="size-4" />
                                        {i18nCommon("archive")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleUpdate(form, { "deleted": true })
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
        <DataTable columns={columns} data={forms} />
    )
}