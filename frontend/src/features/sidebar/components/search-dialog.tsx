'use client'

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useForms } from "@/features/forms/hooks/use-forms"
import { Form } from "@/features/forms/types/form"
import { ClipboardListIcon, XIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useState } from "react"
import { formatRelativeDate, getSearchMatch, getSnippet } from "../utils/search"

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
}

export function SearchDialog({ open, onOpenChange }: Props) {
    const [query, setQuery] = useState("")

    const i18nSidebar = useTranslations("Sidebar")
    const locale = useLocale()

    const { data: response } = useForms()
    const forms = response?.data ?? []

    const normalizedQuery = query.trim().toLowerCase()

    const filteredForms = forms.filter((form) =>
        form.name.toLowerCase().includes(normalizedQuery)
        || form.description?.toLowerCase().includes(normalizedQuery)
    )

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                showCloseButton={false}
                className="
                    flex flex-col gap-0
                    !w-[calc(100vw-2rem)]
                    !max-w-[960px]
                    max-h-[min(650px,85dvh)]
                    overflow-hidden
                    p-3 sm:p-4
                    rounded-xl sm:rounded-2xl
                    border border-border/70
                    bg-background
                    shadow-2xl shadow-black/10
                "
            >
                {/* Search */}
                <div className="flex items-center w-full shrink-0">
                    <Input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={`${i18nSidebar("search")}...`}
                        autoFocus
                        className="
                            min-w-0 flex-1
                            border-0 outline-none ring-0
                            shadow-none
                            focus:border-0
                            focus:outline-none
                            focus:ring-0
                            focus-visible:border-0
                            focus-visible:outline-none
                            focus-visible:ring-0
                            focus-visible:shadow-none
                            bg-transparent
                        "
                    />

                    {query.trim().length > 0 && (
                        <span className="
                            px-1 shrink-0
                            border-r border-border/60
                        ">
                            <Button
                                variant="ghost"
                                onClick={() => setQuery("")}
                                className="
                                    w-fit
                                    rounded-lg
                                    text-muted-foreground
                                    hover:text-foreground
                                "
                            >
                                Limpar
                            </Button>
                        </span>
                    )}

                    <span className="pl-1 shrink-0">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onOpenChange(false)}
                            className="
                                rounded-full
                                text-muted-foreground
                                hover:text-foreground
                            "
                        >
                            <XIcon className="size-4" />
                        </Button>
                    </span>
                </div>

                {/* Results */}
                <div className="
                    flex flex-col gap-2
                    min-h-0 flex-1
                    mt-4
                ">
                    <div className="
                        flex items-center justify-between
                        px-2 shrink-0
                    ">
                        <span className="
                            text-xs font-semibold
                            tracking-wide uppercase
                            text-muted-foreground
                        ">
                            {normalizedQuery
                                ? "Resultados da pesquisa"
                                : "Formulários recentes"}
                        </span>
                    </div>

                    <div className="
                        flex flex-col gap-1
                        min-h-0 flex-1
                        overflow-y-auto
                        overscroll-contain
                        pr-1
                    ">
                        {filteredForms.length > 0 ? (
                            filteredForms.map((form) => {
                                const match = getSearchMatch(form, query)

                                const snippet = match
                                    ? getSnippet(
                                        match.text,
                                        match.index,
                                        query.trim()
                                    )
                                    : null

                                const updatedAt = formatRelativeDate(
                                    form.updatedAt,
                                    locale
                                )

                                return (
                                    <Button
                                        key={`search-${form.id}`}
                                        variant="ghost"
                                        className="
                                            w-full h-auto min-h-12
                                            justify-start
                                            px-3 py-2.5
                                            rounded-lg
                                            text-sm font-normal
                                            text-foreground/80
                                            hover:text-foreground
                                            hover:bg-muted/70
                                            transition-colors
                                        "
                                    >
                                        <span className="
                                            flex items-center gap-3
                                            w-full min-w-0
                                        ">
                                            <span className="
                                                flex items-center justify-center
                                                size-9 shrink-0
                                                rounded-lg
                                                border border-border/60
                                                bg-muted/50
                                            ">
                                                <ClipboardListIcon className="
                                                    size-4
                                                    text-muted-foreground
                                                " />
                                            </span>

                                            <span className="
                                                flex flex-col gap-1
                                                min-w-0 flex-1
                                                text-left
                                            ">
                                                {/* Form name and update date */}
                                                <span className="
                                                    flex items-center
                                                    justify-between
                                                    gap-3
                                                    min-w-0 w-full
                                                ">
                                                    <span className="
                                                        truncate
                                                        font-medium
                                                        text-foreground
                                                    ">
                                                        {form.name}
                                                    </span>

                                                    {updatedAt && (
                                                        <span className="
                                                            hidden sm:inline
                                                            shrink-0
                                                            text-[11px]
                                                            text-muted-foreground/70
                                                            tabular-nums
                                                        ">
                                                            {updatedAt}
                                                        </span>
                                                    )}
                                                </span>

                                                {/* Search snippet */}
                                                {match && snippet && (
                                                    <span className="
                                                        min-w-0
                                                        text-xs
                                                        font-normal
                                                        text-muted-foreground
                                                    ">
                                                        <span className="
                                                            line-clamp-2
                                                            leading-relaxed
                                                            break-words
                                                        ">
                                                            {snippet.prefix}
                                                            {snippet.before}
                                                            <strong className="
                                                                font-semibold
                                                                text-foreground
                                                            ">
                                                                {snippet.highlight}
                                                            </strong>
                                                            {snippet.after}
                                                            {snippet.suffix}
                                                        </span>
                                                    </span>
                                                )}
                                            </span>
                                        </span>
                                    </Button>
                                )
                            })
                        ) : (
                            <div className="
                                flex flex-col items-center justify-center
                                flex-1 min-h-36
                                gap-2 text-center
                            ">
                                <div className="
                                    flex items-center justify-center
                                    size-11
                                    rounded-xl
                                    bg-muted/60
                                    border border-border/60
                                ">
                                    <ClipboardListIcon className="
                                        size-5
                                        text-muted-foreground/60
                                    " />
                                </div>

                                <span className="
                                    text-sm font-medium
                                    text-foreground/80
                                ">
                                    Nenhum formulário encontrado
                                </span>

                                <span className="
                                    text-xs text-muted-foreground
                                ">
                                    Tente pesquisar por outro nome.
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
