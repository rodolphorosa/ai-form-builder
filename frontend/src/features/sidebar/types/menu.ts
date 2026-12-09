import { LucideIcon } from "lucide-react"

type Base = {
    title: string
    icon: LucideIcon
}

export type MenuOption = Base & (
    | {
        role: "link"
        href: string
    } | {
        role: "button"
        actionKey: string
    }
)
