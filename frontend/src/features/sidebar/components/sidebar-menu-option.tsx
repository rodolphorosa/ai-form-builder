import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { Link } from "@/i18n/navigation"
import { LucideIcon } from "lucide-react"

interface Props {
    title: string
    icon: LucideIcon
    href: string
    action?: () => void
}

export function SidebarMenuOption({ title, icon, href, action }: Props) {
    const IconComponent = icon as React.ComponentType<{ className?: string }>
    
    return (
        <Link href={href}>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={title}>
                    <IconComponent />
                    {title}
                </SidebarMenuButton>
            </SidebarMenuItem>
        </Link>
    )
}
