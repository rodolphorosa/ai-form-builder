'use client'

import { useTheme } from "next-themes"

type ThemeVariant = "light" | "dark" | "system"

interface ThemeMiniatureProps {
    variant: ThemeVariant
}

interface MiniaturePanelProps {
    dark?: boolean
}

function MiniaturePanel({ dark = false }: MiniaturePanelProps) {
    const panelClass = dark
        ? "bg-zinc-950 text-zinc-100"
        : "bg-white text-zinc-900"

    const sidebarClass = dark ? "bg-zinc-900" : "bg-zinc-100"

    const cardClass = dark
        ? "border-zinc-700 bg-zinc-800"
        : "border-zinc-200 bg-zinc-100"

    return (
        <span className={`flex min-w-0 flex-1 ${panelClass}`}>
            <span
                className={`flex w-5 shrink-0 flex-col gap-1 p-1 ${sidebarClass}`}
            >
                <span className="size-1.5 rounded-full bg-current opacity-70" />
                <span className="h-1 w-full rounded-full bg-current opacity-20" />
                <span className="h-1 w-3/4 rounded-full bg-current opacity-20" />
            </span>

            <span className="flex min-w-0 flex-1 flex-col gap-2 p-1.5">
                <span className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-current" />
                    <span className="h-1 w-6 rounded-full bg-current opacity-70" />
                </span>

                <span className="grid flex-1 grid-cols-2 gap-1">
                    <span className={`rounded-[2px] border ${cardClass}`} />
                    <span className={`rounded-[2px] border ${cardClass}`} />
                </span>
            </span>
        </span>
    )
}

export function ThemeMiniature({ variant }: ThemeMiniatureProps) {
    const { theme, setTheme } = useTheme()

    const isSelected = theme === variant

    const labels: Record<ThemeVariant, string> = {
        light: "Claro",
        dark: "Escuro",
        system: "Sistema",
    }

    return (
        <button
            type="button"
            aria-label={`Tema ${labels[variant]}`}
            aria-pressed={isSelected}
            onClick={() => setTheme(variant)}
            className={`
                relative flex h-[60px] w-20 shrink-0
                overflow-hidden rounded-md border shadow-sm
                transition-all
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-ring focus-visible:ring-offset-2
                ${isSelected
                    ? "border-primary ring-2 ring-primary/20"
                    : "hover:border-foreground/30"
                }
            `}
        >
            {variant === "system" ? (
                <>
                    <MiniaturePanel />

                    <span 
                        className="
                            absolute 
                            inset-y-0 
                            right-0 
                            w-1/2 
                            overflow-hidden"
                    >
                        <span className="flex h-full w-[160px]">
                            <MiniaturePanel dark />
                        </span>
                    </span>
                </>
            ) : (
                <MiniaturePanel dark={variant === "dark"} />
            )}
        </button>
    )
}
