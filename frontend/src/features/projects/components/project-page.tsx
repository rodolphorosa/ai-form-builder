import { AppContentWrapper } from "@/features/common/app-content-wrapper"
import { ProjectSummary } from "./project-summary"
import { ProjectHeader } from "./project-header"
import { FormsGrade } from "./forms-grade"
import { FormsList } from "./forms-list"

interface Props {
    id: string
}

export function ProjectPage({ id }: Props) {
    return (
        <AppContentWrapper>
            <div 
                className="
                    mx-auto
                    flex w-full max-w-6xl
                    flex-col gap-8
                    overflow-y-auto
                    p-4 sm:p-6 lg:p-8
                "
            >
                <ProjectHeader id={id} />
                <ProjectSummary id={id} />
                <FormsList projectId={id} />
            </div>
        </AppContentWrapper>
    )
}
