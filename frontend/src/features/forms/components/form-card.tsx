'use client'

import { Link } from "@/i18n/navigation"
import { parseUpdateDate } from "@/lib/utils"
import { Form } from "@/features/forms/types/form"
import { FormSectionThumbnail } from "./form-section-thumbnail"
import { FormDropdown } from "./form-dropdown-menu"
import { useLocale, useTranslations } from "next-intl"
import { useUpdateForm } from "../hooks/use-update-form"
import { UpdateFormRequest } from "@/api/types"
import { toast } from "sonner"
import { useDuplicateForm } from "../hooks/use-duplicate-form"
import { MarqueeText } from "@/features/common/marquee-text"
import { Project } from "@/features/projects/types/project"
import { useMoveForm } from "../hooks/use-move-form"
import { useProjects } from "@/features/projects/hooks/use-projects"

interface Props {
    form: Form
}

export function FormCard({ form }: Props) {
    const locale = useLocale()
    const i18nCommon = useTranslations("Common")

    const { mutate: updateForm } = useUpdateForm()
    const { mutate: moveForm } = useMoveForm()
    const { mutate: duplicateForm } = useDuplicateForm()

    const { data: response } = useProjects()

    const projects = response?.data ?? []

    function handleUpdate(payload: UpdateFormRequest) {
        updateForm({ id: form.id, payload }, {
            onSuccess: () => toast.success("Formulário atualizado com sucesso!"),
            onError: () => toast.error("Não foi possível atualizar o formulário.")
        })
    }

    function handleMove(sourceId: string, targetId: string) {
        moveForm({ formId: form.id, sourceId, targetId }, {
            onSuccess: () => toast.success("Formulário movido com sucesso!"),
            onError: () => toast.error("Não foi possível mover o formulário.")
        })
    }

    function handleDuplicate() {
        duplicateForm({ id: form.id }, {
            onSuccess: () => toast.success("Formulário duplicado com sucesso!"),
            onError: () => toast.error("Não foi possível duplicar o formulário.")
        })
    }

    return (
        <Link href={`/forms/${form.id}`}>
            <div
                className="
                    group 
                    border 
                    rounded-lg 
                    shadow-sm 
                "
            >
                <div 
                    className="
                        h-[180px] 
                        bg-muted/60 
                        p-2 
                        flex 
                        justify-center 
                        overflow-hidden
                    "
                >
                    <div 
                        className="
                            flex 
                            flex-col 
                            gap-1 
                            bg-card 
                            border 
                            rounded-sm 
                            shadow-sm 
                            w-full 
                            p-4 
                            scale-[0.95] 
                            origin-top 
                            overflow-y-auto 
                            scrollbar-none 
                            transition-transform 
                            duration-300 
                            group-hover:scale-100
                        "
                    >
                        <div 
                            className="
                                text-center 
                                text-[8px] 
                                font-semibold
                            "
                        >
                            {form.name}
                        </div>
                        
                        <div className="flex flex-col gap-1">
                            {form.schema.sections.map(section => (
                                <FormSectionThumbnail 
                                    key={section.id} 
                                    section={section} 
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div 
                    className="
                        flex 
                        flex-col 
                        justify-between 
                        p-3 
                        gap-4 
                        rounded-b-lg 
                        bg-card 
                        cursor-pointer
                    "
                >
                    <div 
                        className="
                            flex 
                            flex-row 
                            gap-4 
                            justify-between
                        "
                    >
                        <div className="flex flex-col gap-1 min-w-0">
                            <div 
                                className="
                                    text-sm 
                                    font-medium 
                                    leading-tight 
                                    truncate
                                "
                            >
                                {form.name}
                            </div>

                            {projects && (
                                <div 
                                    className="
                                        text-xs 
                                        font-medium 
                                        text-muted-foreground 
                                        truncate
                                    "
                                >
                                    {
                                        projects.
                                        find(
                                            it => it.id === form.projectId
                                        )?.
                                        name ?? "Sem projeto"
                                    }
                                </div>
                            )}
                            
                            <div 
                                className="
                                    text-xs 
                                    font-normal 
                                    text-muted-foreground 
                                    self-start 
                                    truncate
                                "
                            >
                                <span>{i18nCommon("edited")}</span>
                                <span>{" "}</span>
                                <span>
                                    {parseUpdateDate(form.updatedAt, locale)}
                                </span>
                            </div>
                        </div>
                        <FormDropdown 
                            form={form}
                            projects={projects ?? []}
                            onMove={(project) => {
                                handleMove(form.projectId, project.id)
                            }}
                            onExport={(format) => {}}
                            onPin={() => handleUpdate({ "pinned": true })}
                            onUnpin={() => handleUpdate({ "pinned": false })}
                            onArchive={() => handleUpdate({ "archived": true })}
                            onDuplicate={handleDuplicate}
                            onDelete={() => handleUpdate({ "deleted": true })}
                        />
                    </div>
                </div>
            </div>
        </Link>
    )
}
