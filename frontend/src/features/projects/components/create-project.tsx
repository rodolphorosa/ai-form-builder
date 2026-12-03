'use client'

import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Project } from "@/features/forms/types/form"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { projectService } from "../api/project.service"
import { useCreateProject } from "../hooks/use-create-project"

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
    onCreate?: (project: Project) => void | Promise<void>
    onError?: (error: unknown) => void 
}

export default function CreateProject({
    open,
    onOpenChange,
    onCreate,
    onError
}: Props) {
    const [name, setName] = useState<string>("")
    const [description, setDescription] = useState<string>("")

    const i18nForms = useTranslations("Forms")
    const i18nCommon = useTranslations("Common")

    const { mutate: createProject } = useCreateProject()

    function handleCreate(name: string, description: string | null) {
        createProject({ name, description }, {
            onSuccess: (response) => {
                const project = response.data
                onCreate?.(project)
                onOpenChange(false)
            },
            onError: (error) => onError?.(error)
        })
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {i18nForms("new project")}
                    </DialogTitle>
                </DialogHeader>

                <FieldGroup>
                    <Field>
                        <Label htmlFor={"project-name"}>
                            {i18nCommon("name")}
                        </Label>

                        <Input 
                            key="project-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value ?? "")}
                        />
                    </Field>

                    <Field>
                        <Label>
                            {i18nCommon("description")}
                        </Label>

                        <Input 
                            key="project-description"
                            type="text"
                            value={description}
                            onChange={(e) => {
                                setDescription(e.target.value ?? "")
                            }}
                        />
                    </Field>
                </FieldGroup>

                <DialogFooter>
                    <DialogClose render={
                        <Button variant="ghost">
                            {i18nCommon("cancel")}
                        </Button>
                    }/>

                    <Button 
                        variant="outline"
                        onClick={() => handleCreate(name, description)}
                        disabled={!name || name.trim().length == 0}
                    >
                        {i18nCommon("save")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
