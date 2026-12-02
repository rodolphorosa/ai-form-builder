'use client'

import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Form } from "@/features/forms/types/form"
import { useTranslations } from "next-intl"
import { useState } from "react"
import CreateFormTrigger from "./create-form-trigger"
import CreateFormCard from "./create-form-card"
import { FileUp } from "lucide-react"
import FileDropzone from "./file-dropzone"
import { FileAttachment } from "../../dialogs/attachment"
import { Button } from "@/components/ui/button"
import { formService } from "@/features/forms/api/form.service"
import { useRouter } from "@/i18n/navigation"

export default function CreateFromJson() {
    const [open, setOpen] = useState(false)

    const [file, setFile] = useState<File | null>(null)
    const [form, setForm] = useState<Form | null>(null)
    const [state, setState] = useState<"success" | "failure">()

    const router = useRouter()

    const i18nCommon = useTranslations("Common")
    const i18nWorkspace = useTranslations("Workspace")

    async function handleOnFileSelect(file: File) {
        setFile(file)

        try {
            const text = await file.text()
            const json = JSON.parse(text) as Form
            setForm(json)
            setState("success")
        } catch {
            setForm(null)
            setState("failure")
        }
    }

    async function createFromJson() {
        if (!file || !form) return

        try {
            const response = await formService.createFromJson({form: form})
            
            const data = response.data
            
            router.push(`/forms/${data.id}`)
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>

            <DialogTrigger render={
                <CreateFormTrigger role="button">
                    <CreateFormCard 
                        icon={FileUp}
                        title={i18nWorkspace("file up")}
                        description={i18nWorkspace("file up / subtext")}
                    />
                </CreateFormTrigger>
            }/>
            
            <DialogContent>
                
                <DialogHeader>
                    <DialogTitle>
                        {i18nWorkspace("file up")}
                    </DialogTitle>
                </DialogHeader>

                {file && <FileAttachment file={file} type="json" />}

                <FileDropzone
                    accept="application/json"
                    onFileSelect={handleOnFileSelect}
                    dropIcon={FileUp}
                    dropText="Drop JSON file here"
                    selectText="Select JSON file"
                />

                <DialogFooter>
                    <DialogClose render={
                        <Button variant="secondary">
                            {i18nCommon("cancel")}
                        </Button>
                    }/>

                    <Button 
                        variant="outline" 
                        disabled={!file} 
                        onClick={() => {
                            createFromJson()
                        }}
                    >
                        {i18nCommon("create")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
