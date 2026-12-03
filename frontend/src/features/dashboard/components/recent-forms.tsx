'use client'

import { DashboardCardsWrapper } from "@/features/common/dashboard-cards-wrapper"
import { FormCard } from "@/features/forms/components/form-card"
import useForms from "@/features/forms/hooks/use-forms"
import { useProjects } from "@/features/projects/hooks/use-projects"
import { useTranslations } from "next-intl"
import { Fragment } from "react/jsx-runtime"

export function RecentForms() {
    const { 
        data: formsResponse, 
        isPending: isFormsPending, 
        isError: isFormsError, 
        error: formsError 
    } = useForms()
    
    const { 
        data: projectsResponse, 
        isPending: isProjectsPending, 
        isError: isProjectsError, 
        error: projectsError 
    } = useProjects()

    const forms = formsResponse?.data ?? []
    const projects = projectsResponse?.data ?? []

    const i18nWorkspace = useTranslations("Workspace")

    if (isFormsPending) {
        return (
            <div>Fetching recent forms...</div>
        )
    }

    if (isFormsError) {
        return (
            <div>Could not fetch recent forms.</div>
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
                    font-medium"
                >
                <span>
                    {i18nWorkspace("keep on")}
                </span>
                
                {forms.length > 4 && (
                    <span className="text-muted-foreground cursor-pointer">
                        {i18nWorkspace("see more")}
                    </span>
                )}
            </div>
            
            <DashboardCardsWrapper>
                {forms.slice(0, 4).map(form => (
                    <FormCard 
                        key={form.id} 
                        form={form} 
                        projects={projects} 
                    />
                ))}
            </DashboardCardsWrapper>
        </div>
    )
}
