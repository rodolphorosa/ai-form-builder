"use client"

import { Form, FormSchema, MoveAction, Project } from "@/features/forms/types/form"
import { useEffect, useState } from "react"
import { Astroid } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { useRouter } from "@/i18n/navigation"
import { ProjectCreate } from "../dialogs/project"
import { useAuth } from "@/contexts/auth-context"
import { RenameForm } from "../dialogs/rename-form"
import { useWorkspace } from "@/contexts/workspace-context"
import useForms from "@/features/forms/hooks/use-forms-v1"
import useProjects from "@/features/projects/hooks/use-projects-v1"
import { RenameProject } from "../dialogs/rename-project"
import React from "react"
import { AppContentWrapper } from "../common/app-content-wrapper"
import { CreateBlankForm } from "../forms/components/create-blank-form"
import { CreateWithAi } from "../forms/components/create-with-ai"
import { CreateFromImage } from "../forms/components/create-from-image"
import { CreateFromJson } from "../forms/components/create-from-json"
import { FormCard } from "../forms/components/form-card"
import { ProjectCard } from "../projects/components/project-card"


export const Workspace = () => {
    const router = useRouter()
    const locale = useLocale()
    
    const { isLoading, isAuthenticated } = useAuth()
    const { projects, forms } = useWorkspace()
    
    const {
        createForm,
        renameForm,
        moveToNewProject,
        moveForm,
        pinForm,
        unpinForm,
        archiveForm,
        duplicateForm,
        deleteForm,
        exportForm
    } = useForms()
    
    const {
        renameProject,
        pinProject,
        unpinProject,
        archiveProject,
        deleteProject
    } = useProjects()

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.replace("/login")
        }
    }, [isLoading, isAuthenticated, router])
    
    const [projectCreateOpen, setProjectCreateOpen] = useState<boolean>(false)
    const [renameFormOpen, setRenameFormOpen] = useState<boolean>(false)
    const [renameProjectOpen, setRenameProjectOpen] = useState<boolean>(false)

    const [formToRename, setFormToRename] = useState<Form | null>(null)
    const [projectToRename, setProjectToRename] = useState<Project | null>(null)
    
    const [moveAction, setMoveAction] = useState<MoveAction | undefined>()

    const i18nWorkspace = useTranslations("Workspace")
    const i18nCommon = useTranslations("Common")

    const common = useTranslations("Common")

    const countItems = (schema: FormSchema) => {
        return schema.sections.reduce((acc, cur) => {
            return acc + cur.items.length
        }, 0)
    }

    const onMoveForm = (action: MoveAction) => {
        if (action.type == "create") {
            setProjectCreateOpen(true)
            setMoveAction(action)
        }

        if (action.type == "search") {

        }

        if (action.type == "project") {
            moveForm(action.form, action.project)
        }
    }

    const onCreateProject = async (name: string, description: string) => {
        try {
            await moveToNewProject(name, description, moveAction!.form)
        } catch(err) {
            console.error(err)
        } finally {
            setProjectCreateOpen(false)
            setMoveAction(undefined)
        }
    }

    if (isLoading || !isAuthenticated) {
        return null
    }

    return (
        <AppContentWrapper>
            <div className="flex flex-col p-8 gap-8 overflow-y-auto w-fit mx-auto">
                <div className="flex flex-col gap-2 max-w-[976px]">
                    <span className="text-2xl flex flex-row gap-2 items-center">
                        <Astroid className="text-indigo-600 fill-indigo-600/10" />
                        {i18nWorkspace("create today")}
                    </span>
                    <span className="text-lg">
                        {i18nWorkspace("use AI to create")}
                    </span>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="text-sm font-medium">Criar novo formulário</div>
                    <div className="flex flex-wrap gap-4 items-start content-start">
                        <CreateWithAi />
                        <CreateBlankForm />
                        <CreateFromJson />
                        <CreateFromImage />
                    </div>
                </div>
                <div className="flex flex-col gap-2 w-auto">
                    <div 
                        className="
                            w-full 
                            flex flex-row 
                            items-center justify-between 
                            text-sm font-medium"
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
                    <div className="flex flex-wrap gap-4 items-start content-start ">
                        {forms.slice(0, 4).map(form => (
                            <React.Fragment key={form.id}>
                                <FormCard form={form} projects={projects} />
                            </React.Fragment>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col gap-2 w-auto">
                    <div 
                        className="
                            w-full 
                            flex flex-row 
                            items-center justify-between 
                            text-sm font-medium"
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
                    <div className="flex flex-wrap gap-4 items-start content-start ">
                        {projects.slice(0, 4).map(project => (
                            <React.Fragment key={project.id}>
                                <ProjectCard project={project} />
                            </React.Fragment>
                        ))}
                    </div>
                </div>
                <ProjectCreate 
                    open={projectCreateOpen} 
                    onOpenChange={setProjectCreateOpen} 
                    onCreate={onCreateProject} 
                />
                <RenameForm 
                    form={formToRename!} 
                    open={renameFormOpen} 
                    onOpenChange={setRenameFormOpen} 
                    onSave={(form, name) => {
                        renameForm(form, name)
                        setFormToRename(null)
                        setRenameFormOpen(false)
                    }}
                    onCancel={() => {}} 
                />
                <RenameProject 
                    project={projectToRename!}
                    open={renameProjectOpen}
                    onOpenChange={setRenameProjectOpen}
                    onSave={(project, name) => {
                        renameProject(project, name)
                        setProjectToRename(null)
                        setRenameProjectOpen(false)
                    }}
                    onCancel={() => {}}
                />
            </div>
        </AppContentWrapper>
    )
}
