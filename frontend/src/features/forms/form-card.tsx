import { Link } from "@/i18n/navigation"
import { parseUpdateDate } from "@/lib/utils"
import { Form, Project } from "@/types/form"
import { Fragment } from "react/jsx-runtime"
import FormSectionThumbnail from "./form-section-thumbnail"
import { FormDropdown } from "../workspace/dropdown-menus/form-options"
import { useLocale, useTranslations } from "next-intl"

interface Props {
    form: Form
    projects?: Project[]
}

export default function FormCard({ form, projects }: Props) {
    const locale = useLocale()
    const i18nCommon = useTranslations("Common")

    return (
        <Link href={`/forms/${form.id}`}>
            <div
                className="
                    group 
                    border 
                    rounded-lg 
                    shadow-sm 
                    h-fit 
                    w-[240px]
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
                                <Fragment key={section.id}>
                                    <FormSectionThumbnail section={section} />
                                </Fragment>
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

                            <div 
                                className="
                                    text-xs 
                                    font-medium 
                                    text-muted-foreground 
                                    truncate
                                "
                            >
                                {
                                    projects?.
                                    find(
                                        it => it.id === form.projectId
                                    )?.
                                    name ?? "Sem projeto"
                                }
                            </div>
                            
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
                            onMove={(action) => {}}
                            onExport={(form, format) => {}}
                            onPin={(form) => {}}
                            onUnpin={(form) => {}}
                            onArchive={(form) => {}}
                            onDuplicate={(form) => {}}
                            onDelete={(form) => {}}
                        />
                    </div>
                </div>

            </div>
        </Link>
    )
}
