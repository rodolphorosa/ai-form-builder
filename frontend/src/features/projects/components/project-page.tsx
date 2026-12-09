import { AppContentWrapper } from "@/features/common/app-content-wrapper"
import { ProjectSummary } from "./project-summary"
import { ProjectHeader } from "./project-header"
import { FormsGrade } from "./forms-grade"
import { FormsList } from "./forms-list"
import { AppContent } from "@/features/common/app-content"

interface Props {
    id: string
}

export function ProjectPage({ id }: Props) {
    return (
        <AppContentWrapper>
            <AppContent>
                <ProjectHeader id={id} />
                <ProjectSummary id={id} />
                <FormsList projectId={id} />
            </AppContent>
        </AppContentWrapper>
    )
}
