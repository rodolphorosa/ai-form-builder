'use client'

import { Button } from "@/components/ui/button"
import { 
    Dialog, 
    DialogClose, 
    DialogContent, 
    DialogFooter, 
    DialogHeader, 
    DialogTitle 
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Project } from "@/features/forms/types/form"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { useUpdateProject } from "../hooks/use-update-project"
import { toast } from "sonner"

interface Props {
    project: Project
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function RenameProject({ project, open, onOpenChange }: Props) {
    const [name, setName] = useState<string>(project.name)

    const i18nCommon = useTranslations("Common")

    const { mutate: renameProject } = useUpdateProject()

    function handleRename() {
        if (!name.trim()) return

        renameProject({ 
            id: project.id, 
            payload: {
                "name": name
            }
        }, {
            onSuccess: () => {
                toast.success("Projeto renomeado com sucesso!")
                onOpenChange(false)
            },
            onError: () => toast.error("Não foi possível renomear o projeto.")
        })
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent onClick={(e) => e.stopPropagation()}>
                <DialogHeader>
                    <DialogTitle>
                        Rename project
                    </DialogTitle>
                </DialogHeader>

                <Input 
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value ?? "")}
                />

                <DialogFooter>
                    <DialogClose render={
                        <Button variant="ghost">
                            {i18nCommon("cancel")}
                        </Button>
                    }/>

                    <Button 
                        variant="outline"
                        onClick={handleRename}
                        disabled={!name.trim()}
                    >
                        {i18nCommon("save")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
