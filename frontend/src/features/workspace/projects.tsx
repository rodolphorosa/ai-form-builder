
"use client"

import { useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { ColumnDef } from "@tanstack/react-table"

import {
    Archive,
    ArrowDownWideNarrow,
    Ellipsis,
    FolderClosed,
    FolderPlusIcon,
    LayoutGridIcon,
    Pencil,
    Pin,
    Rows3Icon,
    Search,
    Trash
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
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

import useProjects from "@/features/projects/hooks/use-projects-v1"
import { useWorkspace } from "@/contexts/workspace-context"
import { parseUpdateDate } from "@/lib/utils"

import { DataTable } from "../common/data-table"
import { AppContentWrapper } from "../common/app-content-wrapper"
import { Project } from "../projects/types/project"
import { ProjectCard } from "@/features/projects/components/project-card"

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

    const locale = useLocale()

    const { projects } = useWorkspace()

    const {
        pinProject,
        archiveProject,
        deleteProject
    } = useProjects()

    const selectedSort = sortOptions.find(
        (option) => option.value === sortBy
    )

    const columns: ColumnDef<Project>[] = [
        {
            accessorKey: "name",
            header: i18nCommon("name"),
            cell: ({ row }) => {
                const project = row.original
                const formCount = project.formCount || 0

                return (
                    <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted/50 text-muted-foreground">
                            <FolderClosed className="size-4" />
                        </div>

                        <div className="flex min-w-0 flex-col gap-0.5">
                            <span className="truncate font-medium">
                                {project.name}
                            </span>

                            <span className="text-xs text-muted-foreground">
                                {formCount
                                    ? `${formCount} ${
                                        formCount > 1
                                            ? i18nCommon("forms")
                                            : i18nCommon("form")
                                    }`
                                    : "Sem formulários"
                                }
                            </span>
                        </div>
                    </div>
                )
            }
        },
        {
            id: "updated-at",
            accessorFn: (project) =>
                parseUpdateDate(project.updatedAt, locale),
            header: i18nCommon("updated"),
            cell: ({ getValue }) => (
                <span className="text-muted-foreground">
                    {getValue<string>()}
                </span>
            )
        },
        {
            id: "actions",
            header: "",
            cell: ({ row }) => {
                const project = row.original

                return (
                    <div className="flex justify-end">
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                render={
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="size-8 text-muted-foreground hover:text-foreground"
                                        onClick={(e) => e.stopPropagation()}
                                        onPointerDown={(e) => e.stopPropagation()}
                                    >
                                        <Ellipsis className="size-4" />
                                    </Button>
                                }
                            />

                            <DropdownMenuContent
                                align="end"
                                className="w-48"
                            >
                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <Pencil className="size-4" />
                                        {i18nCommon("rename")}
                                    </DropdownMenuItem>

                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            pinProject(project)
                                        }}
                                    >
                                        <Pin className="size-4" />
                                        {i18nCommon("pin")}
                                    </DropdownMenuItem>

                                    <DropdownMenuItem
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            archiveProject(project)
                                        }}
                                    >
                                        <Archive className="size-4" />
                                        {i18nCommon("archive")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>

                                <DropdownMenuSeparator />

                                <DropdownMenuGroup>
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            deleteProject(project)
                                        }}
                                    >
                                        <Trash className="size-4" />
                                        {i18nCommon("delete")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                )
            }
        }
    ]

    return (
        <AppContentWrapper>
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">

                {/* Header */}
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

                {/* Projects */}
                <Tabs defaultValue="grid">
                    <div className="flex flex-col gap-4">

                        {/* Toolbar */}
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

                        {/* Grid */}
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

                        {/* List */}
                        <TabsContent value="list" className="mt-0">
                            <DataTable
                                columns={columns}
                                data={projects}
                            />
                        </TabsContent>
                    </div>
                </Tabs>
            </div>
        </AppContentWrapper>
    )
}
