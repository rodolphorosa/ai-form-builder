'use client'

import { useLocale } from "next-intl"
import { useProject } from "../hooks/use-project"
import { formatDate } from "../utils/utils"
import { parseUpdateDate } from "@/lib/utils"

interface Props {
    id: string
}

export function ProjectSummary({ id }: Props) {
    const { data: response } = useProject(id)
    const locale = useLocale()

    const project = response?.data

    if (!project) {
        return (<></>)
    }

    return (
        <div className="
            flex flex-col
            divide-y divide-border
            md:flex-row md:divide-y-0 md:divide-x
            border rounded-lg 
        ">
            <ProjectInfoCard
                info="Formulários"
                value={project.formCount.toString()}
            />
            <ProjectInfoCard
                info="Criado em"
                value={formatDate(project.createdAt, locale)}
            />
            <ProjectInfoCard
                info="Última edição"
                value={parseUpdateDate(project.updatedAt, locale)}
            />
        </div>
    )
}

function ProjectInfoCard({ info, value }: { info: string, value: string }) {
    return (
        <div className="
            flex flex-1 flex-col gap-1
            px-4 py-2
        ">
            <span className="text-muted-foreground text-sm">
                {info}
            </span>
            <span className="font-semibold text-sm md:text-lg">
                {value}
            </span>
        </div>
    )
}
