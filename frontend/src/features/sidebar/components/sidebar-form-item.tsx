
'use client'

import { useState } from "react"
import { ClipboardListIcon, PinIcon, PinOffIcon } from "lucide-react"
import { toast } from "sonner"

import { UpdateFormRequest } from "@/api/types"
import { FormDropdown } from "@/features/forms/components/form-dropdown-menu"
import { useDuplicateForm } from "@/features/forms/hooks/use-duplicate-form"
import { useUpdateForm } from "@/features/forms/hooks/use-update-form"
import { Form } from "@/features/forms/types/form"
import { Link, usePathname } from "@/i18n/navigation"
import { cn } from "@/lib/utils"

import { MarqueeText } from "../../common/marquee-text"
import { Project } from "@/features/projects/types/project"
import { useMoveForm } from "@/features/forms/hooks/use-move-form"

interface Props {
    form: Form
    projects: Project[]
    displayIcon?: boolean
}

export function SidebarFormItem({ form, projects, displayIcon }: Props) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    const PinComponent = form.pinned ? PinOffIcon : PinIcon

    const pathname = usePathname()
    const isActive = pathname === `/forms/${form.id}`

    const { mutate: updateForm } = useUpdateForm()
    const { mutate: moveForm} = useMoveForm()
    const { mutate: duplicateForm } = useDuplicateForm()

    function handleUpdate(payload: UpdateFormRequest) {
        updateForm(
            { id: form.id, payload },
            {
                onSuccess: () => toast.success("Formulário atualizado com sucesso!"),
                onError: () => toast.error("Não foi possível atualizar o formulário.")
            }
        )
    }

    function handleMove(sourceId: string, targetId: string) {
        moveForm({ formId: form.id, sourceId, targetId }, {
            onSuccess: () => toast.success("Formulário movido com sucesso"),
            onError: () => toast.error("Não foi possível mover o formulário.")
        })
    }

    function handleDuplicate() {
        duplicateForm(
            { id: form.id },
            {
                onSuccess: () => toast.success("Formulário duplicado com sucesso!"),
                onError: () => toast.error("Não foi possível duplicar o formulário.")
            }
        )
    }

    return (
        <div
            className={cn(
                "group/form relative flex w-full min-w-0 items-center rounded-lg",
                "cursor-pointer hover:bg-muted",
                (isActive || isDropdownOpen) && "bg-muted"
            )}
        >
            <Link
                href={`/forms/${form.id}`}
                className={cn(
                    "flex min-w-0 transition-[padding-right]",
                    (isDropdownOpen
                        ? "pr-12"
                        : "group-hover/form:pr-12")
                )}
            >
                <div 
                    className="
                        flex 
                        w-full 
                        min-w-0 
                        items-center 
                        gap-2 
                        truncate 
                        py-2 
                        pl-2 
                        pr-2
                    "
                >
                    {displayIcon && (
                        <ClipboardListIcon className="h-4 w-4 shrink-0" />
                    )}

                    <MarqueeText>
                        {form.name}
                    </MarqueeText>
                </div>
            </Link>

            <div
                onClick={(e) => e.preventDefault()}
                className={cn(
                    "absolute right-1 z-10 flex items-center bg-muted rounded-md",
                    "transition-opacity",
                    isDropdownOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none group-hover/form:opacity-100 group-hover/form:pointer-events-auto"
                )}
            >
                <PinComponent
                    className="
                        mx-1 
                        h-3 
                        w-3 
                        shrink-0 
                        rotate-30 
                        text-muted-foreground 
                        cursor-pointer 
                    "
                    onClick={() => handleUpdate({ pinned: !form.pinned })}
                />

                <FormDropdown
                    form={form}
                    projects={projects}
                    onMove={(project) => {
                        handleMove(form.projectId, project.id)
                    }}
                    onExport={(format) => {}}
                    onPin={() => handleUpdate({ pinned: true })}
                    onUnpin={() => handleUpdate({ pinned: false })}
                    onArchive={() => handleUpdate({ archived: true })}
                    onDelete={() => handleUpdate({ deleted: true })}
                    onDuplicate={handleDuplicate}
                    className="text-muted-foreground hover:text-foreground"
                    onOpenChange={setIsDropdownOpen}
                />
            </div>
        </div>
    )
}
