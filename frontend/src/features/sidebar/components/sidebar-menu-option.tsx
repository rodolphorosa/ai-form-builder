import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar"
import { Link } from "@/i18n/navigation"
import { LucideIcon } from "lucide-react"

type BaseProps = {
    title: string
    icon: LucideIcon
}

type Props = BaseProps & (
    | {
        role: "link"
        href: string
    } | {
        role: "button"
        action: () => void
    }
)

export function SidebarMenuOption({ title, icon, ...props }: Props) {
    const IconComponent = icon as React.ComponentType<{ className?: string }>
    
    return (
        <>
            {props.role == "link" && (
                <Link href={props.href}>
                    <SidebarMenuItem>
                        <SidebarMenuButton tooltip={title}>
                            <IconComponent />
                            {title}
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </Link>
            )}

            {props.role == "button" && (
                <SidebarMenuButton onClick={props.action}>
                    <IconComponent />
                    {title}
                </SidebarMenuButton>
            )}
        </>
    )
}
