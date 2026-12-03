'use client'

import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Form } from "@/features/forms/types/form"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { useUpdateForm } from "../hooks/use-update-form"
import { UpdateFormRequest } from "@/api/types"
import { toast } from "sonner"

interface Props {
    form: Form
    open: boolean
    onOpenChange: (open: boolean) => void
}

export default function RenameForm({ form, open, onOpenChange }: Props) {
    const i18nCommon = useTranslations("Common")

    const [name, setName] = useState<string>(form.name)

    const { mutate: renameForm } = useUpdateForm()

    function handleRename(payload: UpdateFormRequest) {
        renameForm({ id: form.id, payload }, {
            onSuccess: () => {
                toast.success("Formulário renomeado com sucesso")
                onOpenChange(false)
            },
            onError: () => toast("Não foi possível renomear o formulário.")
        })
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                onClick={(e) => e.stopPropagation()}
            >
                <DialogHeader className="font-medium">
                    Rename form
                </DialogHeader>

                <Input 
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value ?? "")}
                />

                <DialogFooter>
                    <DialogClose render={
                        <Button variant="ghost">
                            Cancel
                        </Button>
                    }/>

                    <Button
                        variant="outline"
                        onClick={(e) => {
                            handleRename({ "name": name })
                        }}
                    >
                        Save
                    </Button>
                </DialogFooter>

            </DialogContent>
        </Dialog>
    )
}
