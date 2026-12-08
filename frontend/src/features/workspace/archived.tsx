"use client"

import { useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import {
    Archive,
    FolderClosed,
    Form as FormIcon,
    LayoutGrid,
    Rows3,
    Search
} from "lucide-react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput
} from "@/components/ui/input-group"

import { AppContentWrapper } from "../common/app-content-wrapper"
import ArchivedProjects from "../projects/components/archived-projects"

import { useProjects } from "@/features/projects/hooks/use-projects"
import { useForms } from "@/features/forms/hooks/use-forms"
import ArchivedForms from "../forms/components/archived-forms"

type ViewMode = "grid" | "list"

export function Archived() {
    const i18nCommon = useTranslations("Common")
    const [viewMode, setViewMode] = useState<ViewMode>("grid")

    const {
        data: projectsResponse,
        isLoading: isLoadingProjects,
        isError: isProjectsError
    } = useProjects()

    const {
        data: formsResponse,
        isLoading: isLoadingForms,
        isError: isFormsError
    } = useForms()

    const archivedProjects = useMemo(
        () => (projectsResponse?.data ?? []).filter(project => project.archived),
        [projectsResponse]
    )

    const archivedForms = useMemo(
        () => (formsResponse?.data ?? []).filter(form => form.archived),
        [formsResponse]
    )

    return (
        <AppContentWrapper>
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col gap-4 border-b pb-5">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-xl font-semibold">
                            {i18nCommon("archived")}
                        </h1>
                        <p className="font-medium text-muted-foreground">
                            Gerencie seus projetos e formulários arquivados.
                        </p>
                    </div>
                </div>

                {/* Categories and toolbar */}
                <Tabs defaultValue="projects" className="w-full">
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <TabsList>
                                <TabsTrigger value="projects">
                                    <FolderClosed className="size-4" />
                                    {i18nCommon("projects")}
                                </TabsTrigger>

                                <TabsTrigger value="forms">
                                    <FormIcon className="size-4" />
                                    {i18nCommon("forms")}
                                </TabsTrigger>
                            </TabsList>

                            <div className="flex items-center gap-2">
                                <InputGroup className="w-full sm:max-w-sm">
                                    <InputGroupAddon align="inline-start">
                                        <Search className="size-4 text-muted-foreground" />
                                    </InputGroupAddon>
                                    <InputGroupInput
                                        placeholder={i18nCommon("search archived")}
                                    />
                                </InputGroup>

                                <Tabs
                                    value={viewMode}
                                    onValueChange={(value) => setViewMode(value as ViewMode)}
                                >
                                    <TabsList>
                                        <TabsTrigger value="grid">
                                            <LayoutGrid className="size-4" />
                                        </TabsTrigger>
                                        <TabsTrigger value="list">
                                            <Rows3 className="size-4" />
                                        </TabsTrigger>
                                    </TabsList>
                                </Tabs>
                            </div>
                        </div>

                        <TabsContent value="projects" className="mt-0">
                            <ArchivedProjects
                                // projects={archivedProjects}
                                // viewMode={viewMode}
                                // isLoading={isLoadingProjects}
                                // isError={isProjectsError}
                            />
                        </TabsContent>

                        <TabsContent value="forms" className="mt-0">
                            <ArchivedForms
                                // forms={archivedForms}
                                // viewMode={viewMode}
                                // isLoading={isLoadingForms}
                                // isError={isFormsError}
                            />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </AppContentWrapper>
    )
}
