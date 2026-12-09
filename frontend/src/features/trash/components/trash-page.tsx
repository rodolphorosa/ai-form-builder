"use client"

import { useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import {
    ArrowDownWideNarrow,
    FolderClosed,
    Form as FormIcon,
    Search
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput
} from "@/components/ui/input-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { AppContent } from "@/features/common/app-content"
import { AppContentWrapper } from "@/features/common/app-content-wrapper"
import { PageHeader } from "@/features/common/page-header"
import { PageTitle } from "@/features/common/page-title"
import { Form } from "@/features/forms/types/form"
import { useUpdateForm } from "@/features/forms/hooks/use-update-form"
import { Project } from "@/features/projects/types/project"
import { useUpdateProject } from "@/features/projects/hooks/use-update-project"

import { useDeletedForms } from "../hooks/use-deleted-forms"
import { useDeletedProjects } from "../hooks/use-deleted-projects"
import { TrashForms } from "./trash-forms"
import { TrashProjects } from "./trash-projects"

const sortOptions = [
    { value: "updatedAt", label: "Data de exclusão" },
    { value: "name", label: "Nome" },
    { value: "createdAt", label: "Data de criação" }
]

type TrashItem = {
    name: string
    createdAt: number
    updatedAt: number
}

function matchesQuery(name: string, query: string) {
    return name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
}

function sortItems<T extends TrashItem>(items: T[], sortBy: string) {
    const sorted = [...items]

    if (sortBy === "name") {
        return sorted.sort((a, b) => a.name.localeCompare(b.name, "pt"))
    }

    if (sortBy === "createdAt") {
        return sorted.sort((a, b) => b.createdAt - a.createdAt)
    }

    return sorted.sort((a, b) => b.updatedAt - a.updatedAt)
}

export function TrashPage() {
    const i18nSidebar = useTranslations("Sidebar")
    const i18nCommon = useTranslations("Common")

    const [query, setQuery] = useState("")
    const [sortBy, setSortBy] = useState("updatedAt")
    const [restoringId, setRestoringId] = useState<string>()

    const projectsQuery = useDeletedProjects()
    const formsQuery = useDeletedForms()
    const { mutate: updateProject } = useUpdateProject()
    const { mutate: updateForm } = useUpdateForm()

    const projects = projectsQuery.data?.data ?? []
    const forms = formsQuery.data?.data ?? []
    const isFiltering = query.trim().length > 0

    const visibleProjects = useMemo(
        () => sortItems(
            projects.filter((project) => matchesQuery(project.name, query)),
            sortBy
        ),
        [projects, query, sortBy]
    )

    const visibleForms = useMemo(
        () => sortItems(
            forms.filter((form) => matchesQuery(form.name, query)),
            sortBy
        ),
        [forms, query, sortBy]
    )

    const selectedSort = sortOptions.find((option) => option.value === sortBy)

    function restoreProject(project: Project) {
        setRestoringId(project.id)

        updateProject(
            { id: project.id, payload: { deleted: false } },
            {
                onSuccess: () => toast.success("Projeto restaurado com sucesso!"),
                onError: () => toast.error("Não foi possível restaurar o projeto."),
                onSettled: () => setRestoringId(undefined)
            }
        )
    }

    function restoreForm(form: Form) {
        setRestoringId(form.id)

        updateForm(
            { id: form.id, payload: { deleted: false } },
            {
                onSuccess: () => toast.success("Formulário restaurado com sucesso!"),
                onError: () => toast.error("Não foi possível restaurar o formulário."),
                onSettled: () => setRestoringId(undefined)
            }
        )
    }

    return (
        <AppContentWrapper>
            <AppContent>
                <PageHeader>
                    <PageTitle
                        title={i18nSidebar("trash")}
                        description="Projetos e formulários excluídos ficam aqui por 30 dias e podem ser restaurados."
                    />
                </PageHeader>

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
                                        value={query}
                                        onChange={(event) => setQuery(event.target.value)}
                                        placeholder="Pesquisar na lixeira"
                                    />
                                </InputGroup>

                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        render={
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="shrink-0 justify-between"
                                            >
                                                <ArrowDownWideNarrow />
                                                {selectedSort?.label}
                                            </Button>
                                        }
                                    />

                                    <DropdownMenuContent align="end">
                                        <DropdownMenuGroup>
                                            <DropdownMenuLabel>
                                                Ordenar por
                                            </DropdownMenuLabel>
                                        </DropdownMenuGroup>

                                        <DropdownMenuSeparator />

                                        <DropdownMenuRadioGroup
                                            value={sortBy}
                                            onValueChange={setSortBy}
                                        >
                                            {sortOptions.map((option) => (
                                                <DropdownMenuRadioItem
                                                    key={option.value}
                                                    value={option.value}
                                                >
                                                    {option.label}
                                                </DropdownMenuRadioItem>
                                            ))}
                                        </DropdownMenuRadioGroup>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>

                        <TabsContent value="projects" className="mt-0">
                            <TrashProjects
                                projects={visibleProjects}
                                isLoading={projectsQuery.isLoading}
                                isFiltering={isFiltering}
                                restoringId={restoringId}
                                onRestore={restoreProject}
                            />
                        </TabsContent>

                        <TabsContent value="forms" className="mt-0">
                            <TrashForms
                                forms={visibleForms}
                                isLoading={formsQuery.isLoading}
                                isFiltering={isFiltering}
                                restoringId={restoringId}
                                onRestore={restoreForm}
                            />
                        </TabsContent>
                    </div>
                </Tabs>
            </AppContent>
        </AppContentWrapper>
    )
}
