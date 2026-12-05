import { LucideIcon } from "lucide-react"

export type MenuOption = {
    title: string
    icon: LucideIcon
    href: string
    action?: () => void
}
