'use client'

import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import useForms from "@/features/forms/hooks/use-forms-v1"
import { Form } from "@/features/forms/types/form"
import { useTranslations } from "next-intl"
import { useState } from "react"

interface Props {
    form: Form
    open: boolean
    onOpenChange: (open: boolean) => void
}

export default function RenameForm({ form, open, onOpenChange }: Props) {
    const i18nCommon = useTranslations("Common")

    const [name, setName] = useState<string>(form.name)

    const { renameForm } = useForms()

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
                            renameForm(form, name)
                            onOpenChange(false)
                        }}
                    >
                        Save
                    </Button>
                </DialogFooter>

            </DialogContent>
        </Dialog>
    )
}
