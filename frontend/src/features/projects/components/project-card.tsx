import { Project } from "@/features/forms/types/form";
import { ProjectDropdown } from "@/features/workspace/dropdown-menus/project-options";
import { parseUpdateDate } from "@/lib/utils";
import { useLocale, useTranslations } from "next-intl";

interface Props {
    project: Project
}

export function ProjectCard({ project }: Props) {
    const formCount = project.formCount

    const i18nCommon = useTranslations("Common")
    const locale = useLocale()

    return (
        <div 
            className="
                flex 
                flex-col 
                justify-between 
                p-3 
                gap-4 
                border 
                rounded-lg 
                shadow-sm 
                bg-card
            "
        >
            <div className="flex flex-row gap-4 justify-between">
                <div className="flex flex-col gap-1 min-w-0">
                    <div 
                        className="text-sm font-medium leading-tight truncate"
                    >
                        {project.name}
                    </div>

                    <div className="text-xs text-muted-foreground truncate">
                        {
                            formCount ? (
                                formCount > 1? 
                                `${formCount} ${i18nCommon("forms")}` : 
                                `${formCount} ${i18nCommon("form")}`
                            ) : "Sem formulários"
                        }
                    </div>
                    <div 
                        className="
                            text-xs 
                            font-normal 
                            text-muted-foreground 
                            self-start truncate
                        "
                    >
                        <span>{i18nCommon("updated")}</span>
                        <span>{" "}</span>
                        <span>
                            {parseUpdateDate(project.updatedAt, locale)}
                        </span>
                    </div>
                </div>
                <ProjectDropdown 
                    project={project}
                    onRename={(project) => {}}
                    onPin={(project) => {}}
                    onUnpin={(project) => {}}
                    onArchive={(project) => {}}
                    onDelete={(project) => {}}
                />
            </div>
        </div>
    )
}
