'use client'

import { DashboardCardsWrapper } from "@/features/common/dashboard-cards-wrapper"
import { ProjectCard } from "@/features/projects/components/project-card"
import { useProjects } from "@/features/projects/hooks/use-projects"
import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"
import { Fragment } from "react/jsx-runtime"

export function RecentProjects() {
    const { data: response, isPending, isError, error } = useProjects()

    const i18nWorkspace = useTranslations("Workspace")

    const projects = response?.data ?? []

    if (isPending) {
        return (
            <div>Fetching recent projects...</div>
        )
    }

    if (isError) {
        return (
            <div>Could not fetch projects.</div>
        )
    }

    return (
        <div className="flex flex-col gap-2 w-auto">
            <div 
                className="
                    w-full 
                    flex 
                    flex-row 
                    items-center 
                    justify-between 
                    text-sm 
                    font-medium
                "
            >
                <span>
                    {i18nWorkspace("your recent projects")}
                </span>
                
                {projects.length > 4 && (
                    <Link href="/projects">
                        <span className="text-muted-foreground cursor-pointer">
                            {i18nWorkspace("see more")}
                        </span>
                    </Link>
                )}
            </div>
            
            <DashboardCardsWrapper>
                {projects.slice(0, 4).map(project => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </DashboardCardsWrapper>
        </div>
    )
}