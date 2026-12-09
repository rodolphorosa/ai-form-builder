'use client'

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FormsGrade } from "./forms-grade"
import {
    ArrowDownWideNarrow,
    LayoutGridIcon,
    Rows3Icon,
    ChevronDown,
} from "lucide-react"
import { FormsTable } from "./forms-table"

interface Props {
    projectId: string
}

const sortOptions = [
    { value: "name", label: "Nome" },
    { value: "createdAt", label: "Data de criação" },
    { value: "updatedAt", label: "Última atualização" },
]

export function FormsList({ projectId }: Props) {
    const [sortBy, setSortBy] = useState("updatedAt")

    const selectedSort = sortOptions.find(
        (option) => option.value === sortBy
    )

    return (
        <Tabs defaultValue="grid">
            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-semibold">
                    Formulários
                </h2>

                <div className="
                    flex flex-col gap-2 justify-between
                    sm:flex-row sm:items-center 
                ">
                    <Input
                        type="text"
                        placeholder="Pesquisar formulários"
                        className="w-full min-w-0 sm:flex-1 sm:max-w-sm"
                    />

                    <div className="
                        flex items-center gap-2
                        sm:shrink-0
                    ">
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

                <TabsContent value="grid">
                    <FormsGrade projectId={projectId} />
                </TabsContent>

                <TabsContent value="list">
                    <FormsTable projectId={projectId} sortBy={sortBy} />
                </TabsContent>
            </div>
        </Tabs>
    )
}
