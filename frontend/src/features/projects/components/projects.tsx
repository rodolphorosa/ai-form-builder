
"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import {
    ArrowDownWideNarrow,
    FolderPlusIcon,
    LayoutGridIcon,
    Rows3Icon,
    Search
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator
} from "@/components/ui/dropdown-menu"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput
} from "@/components/ui/input-group"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AppContentWrapper } from "../../common/app-content-wrapper"
import { ProjectCard } from "@/features/projects/components/project-card"
import { useProjects } from "../hooks/use-projects"
import { ProjectsTable } from "./projects-table"

const sortOptions = [
    { value: "name", label: "Nome" },
    { value: "createdAt", label: "Data de criação" },
    { value: "updatedAt", label: "Última atualização" }
]

export function Projects() {
    const [sortBy, setSortBy] = useState("updatedAt")

    const i18nCommon = useTranslations("Common")
    const i18nForms = useTranslations("Forms")
    const i18nProjects = useTranslations("Projects")

    const { data: response } = useProjects()

    const projects = response?.data ?? []

    const selectedSort = sortOptions.find(
        (option) => option.value === sortBy
    )

    return (
        <AppContentWrapper>
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col gap-1">
                        <h1 className="text-xl font-semibold">
                            {i18nCommon("projects")}
                        </h1>

                        <p className="font-medium text-muted-foreground">
                            Organize e gerencie seus projetos.
                        </p>
                    </div>

                    <Button
                        variant="outline"
                        className="w-full sm:w-auto"
                    >
                        <FolderPlusIcon />
                        {i18nForms("new project")}
                    </Button>
                </div>
                <Tabs defaultValue="grid">
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <InputGroup className="w-full sm:max-w-sm">
                                <InputGroupAddon align="inline-start">
                                    <Search className="size-4 text-muted-foreground" />
                                </InputGroupAddon>

                                <InputGroupInput
                                    type="text"
                                    placeholder={i18nProjects("search projects")}
                                />
                            </InputGroup>

                            <div className="flex items-center gap-2 sm:shrink-0">
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        render={
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="flex-1 justify-between sm:flex-none"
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

                                <TabsList>
                                    <TabsTrigger value="grid">
                                        <LayoutGridIcon />
                                    </TabsTrigger>

                                    <TabsTrigger value="list">
                                        <Rows3Icon />
                                    </TabsTrigger>
                                </TabsList>
                            </div>
                        </div>

                        <TabsContent value="grid" className="mt-0">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {projects.map((project) => (
                                    <ProjectCard
                                        key={project.id}
                                        project={project}
                                    />
                                ))}
                            </div>
                        </TabsContent>

                        <TabsContent value="list" className="mt-0">
                            <ProjectsTable sortBy={sortBy} />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </AppContentWrapper>
    )
}
