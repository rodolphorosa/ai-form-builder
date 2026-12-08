"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Archive, Copy, Download, EllipsisVertical, Eye, FileBraces, FolderInput, FolderOpen, FolderPlus, FolderSearch, Moon, Pencil, Pin, Redo, Sun, Trash, Undo } from "lucide-react"
import { useTheme } from "next-themes"
import { useTranslations } from "next-intl";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuPortal, DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Form } from "@/features/forms/types/form"

import { FaRegFilePdf } from "react-icons/fa";
import { formatDistanceToNow } from "date-fns"
import { ptBR } from "date-fns/locale"
import useForms from "@/features/forms/hooks/use-forms-v1"
import { Project } from "../projects/types/project"

interface HeaderProps {
    form: Form | null
    undo: () => void
    redo: () => void
    undoDisabled: boolean
    redoDisabled: boolean
    mode: "edit" | "preview"
    toggleMode: () => void
    projects?: Project[]
    updatedAt?: number
    status?: string
}

export const Header = ({ form, undo, redo, undoDisabled, redoDisabled, mode, toggleMode, projects, updatedAt, status }: HeaderProps) => {
    const i18nCanvas = useTranslations("Canvas")
    const i18nCommon = useTranslations("Common")
    const i18nForms = useTranslations("Forms")

    const { theme, setTheme } = useTheme()
    const {
        moveForm,
        moveToNewProject,
        pinForm,
        unpinForm,
        archiveForm,
        deleteForm,
        duplicateForm,
        exportForm
    } = useForms()

    const toggleTheme = () => {
        if (theme === "dark") {
            setTheme("light")
        } else {
            setTheme("dark")
        }
    }

    const parseUpdateDate = (updatedAt: number) => {
        return formatDistanceToNow(new Date(updatedAt), {
            addSuffix: true,
            locale: ptBR,
        })
    }

    return (
        <div className="flex flex-row p-3 bg-background w-full items-center">
            <div className="flex flex-row gap-1 w-full items-center justify-end">
                <span
                    className="text-xs font-normal"
                >
                    {status && i18nCanvas(status)} {updatedAt && parseUpdateDate(updatedAt)}
                </span>
                <Button variant="ghost" size="icon" onClick={undo} disabled={undoDisabled}>
                    <Undo className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={redo} disabled={redoDisabled}>
                    <Redo className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={toggleMode}>
                    { mode === "edit" ? <Eye className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger 
                        render={
                            <Button variant="ghost" size="icon">
                                <EllipsisVertical className="h-4 w-4"/>
                            </Button>
                        }
                    />
                    <DropdownMenuContent className="w-full">
                        <DropdownMenuGroup>
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger>
                                    <FolderInput />
                                    <div className="text-sm font-medium truncate">
                                        {i18nForms("move to project")}
                                    </div>
                                </DropdownMenuSubTrigger>
                                <DropdownMenuPortal>
                                    <DropdownMenuSubContent>
                                        <DropdownMenuItem>
                                            <FolderPlus className="h-4 w-4 shrink-0" />
                                            <div className="text-sm font-medium truncate">
                                                {i18nForms("new project")}
                                            </div>
                                        </DropdownMenuItem>
                                        {projects && projects.length > 0 && (
                                            <>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem>
                                                    <FolderSearch className="h-4 w-4 shrink-0" />
                                                    <div className="text-sm font-medium truncate">
                                                        {i18nForms("search projects")}
                                                    </div>
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuLabel>
                                                    {i18nCommon("recent")}
                                                </DropdownMenuLabel>
                                            </>
                                        )}
                                        {projects?.slice(0, 3).map(project => {
                                            return (
                                                <DropdownMenuItem key={project.id}>
                                                    <FolderOpen className="h-4 w-4 shrink-0" />
                                                    <div className="text-sm font-medium truncate">
                                                        {project.name}
                                                    </div>
                                                </DropdownMenuItem>
                                            )
                                        })}
                                    </DropdownMenuSubContent>
                                </DropdownMenuPortal>
                            </DropdownMenuSub>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuSub>
                                <DropdownMenuSubTrigger>
                                    <Download className="h-4 w-4 shrink-0" />
                                    <div className="text-sm font-medium truncate">
                                        {i18nCommon("export")}
                                    </div>
                                </DropdownMenuSubTrigger>
                                <DropdownMenuPortal>
                                    <DropdownMenuSubContent>
                                        <DropdownMenuItem
                                            onClick={(e) => {
                                                e.preventDefault()
                                                form && exportForm(form, "json")
                                            }}
                                        >
                                            <FaRegFilePdf className="h-4 w-4 shrink-0" />
                                            <div className="text-sm font-medium truncate">
                                                PDF
                                            </div>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            onClick={(e) => {
                                                e.preventDefault()
                                                form && exportForm(form, "pdf")
                                            }}
                                        >
                                            <FileBraces className="h-4 w-4 shrink-0" />
                                            <div className="text-sm font-medium truncate">
                                                JSON
                                            </div>
                                        </DropdownMenuItem>
                                    </DropdownMenuSubContent>
                                </DropdownMenuPortal>
                            </DropdownMenuSub>
                        </DropdownMenuGroup>
                        <DropdownMenuGroup>
                            <DropdownMenuItem>
                                <Pin />
                                <div className="text-sm font-medium truncate">
                                    {i18nCommon("pin")}
                                </div>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Archive />
                                <div className="text-sm font-medium truncate">
                                    {i18nCommon("archive")}
                                </div>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Copy className="h-4 w-4 shrink-0" />
                                <div className="text-sm font-medium truncate">
                                    {i18nCommon("duplicate")}
                                </div>
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuGroup>
                            <DropdownMenuItem variant="destructive">
                                <Trash />
                                <div className="text-sm font-medium truncate">
                                    {i18nCommon("delete")}
                                </div>
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    )
}
