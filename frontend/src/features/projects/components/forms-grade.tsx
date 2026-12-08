'use client'

import { Form } from "@/features/forms/types/form"
import { useGetForms } from "../hooks/use-get-forms"
import { FormCard } from "@/features/forms/components/form-card"

interface Props {
    projectId: string
}

export function FormsGrade({ projectId}: Props) {
    const { data: response } = useGetForms(projectId)

    const forms: Form[] = response?.data ?? []
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {forms.map((form) => <FormCard key={form.id} form={form} />)}
        </div>
    )
}
