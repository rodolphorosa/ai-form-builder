import { Project } from "@/features/forms/types/form";
import { ProjectDropdown } from "@/features/projects/components/project-dropdown-menu";
import { parseUpdateDate } from "@/lib/utils";
import { useLocale, useTranslations } from "next-intl";
import { useUpdateProject } from "../hooks/use-update-project";
import { UpdateProjectRequest } from "@/api/types";
import { toast } from "sonner";

interface Props {
    project: Project
}

export function ProjectCard({ project }: Props) {
    const formCount = project.formCount

    const i18nCommon = useTranslations("Common")
    const locale = useLocale()

    const { mutate: updateProject } = useUpdateProject()

    function handleUpdate(payload: UpdateProjectRequest) {
        updateProject({ id: project.id, payload }, {
            onSuccess: () => toast.success("Projeto atualizado com sucesso!"),
            onError: () => toast.error("Não foi possível atualizar o projeto.")
        })
    }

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
                    onPin={() => handleUpdate({ "pinned": true })}
                    onUnpin={() => handleUpdate({ "pinned": false })}
                    onArchive={() => handleUpdate({ "archived": true })}
                    onDelete={() => handleUpdate({ "deleted": true })}
                />
            </div>
        </div>
    )
}
