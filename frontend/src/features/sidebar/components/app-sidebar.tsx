'use client'

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { 
    DropdownMenu, 
    DropdownMenuContent, 
    DropdownMenuGroup, 
    DropdownMenuItem, 
    DropdownMenuSeparator, 
    DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu"
import { 
    Sidebar, 
    SidebarContent, 
    SidebarFooter, 
    SidebarGroup, 
    SidebarGroupContent, 
    SidebarGroupLabel, 
    SidebarHeader, 
    SidebarMenu, 
    SidebarMenuButton, 
    SidebarMenuItem, 
    SidebarTrigger, 
    useSidebar 
} from "@/components/ui/sidebar"
import { User } from "@/types/system"
import { 
    AstroidIcon, 
    ChevronDownIcon, 
    CircleUserIcon, 
    HomeIcon, 
    LogOutIcon, 
    SearchIcon, 
    SettingsIcon, 
    UserIcon 
} from "lucide-react"
import { useTranslations } from "next-intl"
import { MENU_OPTIONS } from "../contants/menu-options"
import { SidebarMenuOption } from "./sidebar-menu-option"
import { 
    Collapsible, 
    CollapsibleContent, 
    CollapsibleTrigger 
} from "@/components/ui/collapsible"
import { useForms } from "@/features/forms/hooks/use-forms"
import { SidebarFormItem } from "./sidebar-form-item"
import { useProjects } from "@/features/projects/hooks/use-projects"
import { SidebarProjectItem } from "./sidebar-project-item"
import { useRouter } from "@/i18n/navigation"
import { useCurrentUser } from "@/features/login/hooks/use-current-user"
import { useLogout } from "../hooks/use-logout"
import { SearchDialog } from "./search-dialog"
import { useState } from "react"

function UserInfo({ user }: { user: User | null }) {
    return (
        <>
            <Avatar>
                <AvatarFallback>
                    <UserIcon className="h-4 w-4 shrink-0" />
                </AvatarFallback>
            </Avatar>
            <div
                className="
                    grid 
                    flex-1 
                    text-left 
                    text-sm 
                    leading-tight 
                    group-data-[collapsible=icon]:hidden
                "
            >
                <span className="truncate font-medium">
                    {user?.name}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                    {user?.email}
                </span>
            </div>
        </>
    )
}

export function AppSidebar() {
    const [searchOpen, setSearchOpen] = useState(false)

    const { isMobile, setOpen } = useSidebar()

    const { mutate: logout } = useLogout()
    const { data: user } = useCurrentUser()
    
    const router = useRouter()

    const i18nSidebar = useTranslations("Sidebar")

    const { data: formsResponse } = useForms()
    const { data: projectsResopnse } = useProjects()

    const forms = formsResponse?.data ?? []
    const projects = projectsResopnse?.data ?? []

    const actions = {
        search: () => setSearchOpen(true)
    }

    return (
        <Sidebar variant="sidebar" collapsible="icon">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem
                        className="
                            flex 
                            flex-row 
                            justify-between 
                            items-center
                        "
                    >
                        <SidebarMenuButton
                            onClick={(e) => setOpen(true)}
                        >
                            <AstroidIcon />
                            <span className="font-semibold">
                                Smart Form Builder
                            </span>
                        </SidebarMenuButton>
                        <SidebarTrigger 
                            className="
                                group-data-[collapsible=icon]:hidden 
                                shrink-0
                            "
                        />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {MENU_OPTIONS.map((option) => (
                                <SidebarMenuOption 
                                    key={option.title}
                                    title={i18nSidebar(option.title)}
                                    icon={option.icon}
                                    {...(option.role === "link" ? {
                                        role: "link",
                                        href: option.href
                                    }: {
                                        role: "button",
                                        action: actions[option.actionKey as keyof typeof actions]
                                    })}
                                />
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
                <SidebarGroup
                    className="group-data-[collapsible=icon]:hidden"
                >
                    <SidebarGroupContent>
                        <SidebarMenu className="gap-4">
                            <Collapsible 
                                defaultOpen 
                                className="group/collapsible"
                            >
                                <SidebarMenuItem>
                                    <SidebarGroupLabel
                                        render={<CollapsibleTrigger />}
                                        className="flex justify-betwen text-sm"
                                    >
                                        {i18nSidebar("pinned")}
                                        <ChevronDownIcon />
                                    </SidebarGroupLabel>
                                    <CollapsibleContent>
                                        <div className="flex flex-col gap-0.5">
                                            {projects
                                                .filter(project => project.pinned)
                                                .map(project => (
                                                    <SidebarProjectItem 
                                                        key={project.id}
                                                        project={project}
                                                    />
                                                ))
                                            }
                                            {forms
                                                .filter(form => form.pinned)
                                                .map(form => (
                                                    <SidebarFormItem 
                                                        key={form.id}
                                                        form={form}
                                                        projects={projects}
                                                        displayIcon
                                                    />
                                                )
                                            )}
                                        </div>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>
                            <Collapsible
                                defaultOpen
                                className="group/collapsible"
                            >
                                <SidebarMenuItem>
                                    <SidebarGroupLabel
                                        render={<CollapsibleTrigger />}
                                        className="flex justify-betwen text-sm"
                                    >
                                        {i18nSidebar("recent")}
                                        <ChevronDownIcon />
                                    </SidebarGroupLabel>
                                    <CollapsibleContent>
                                        <div className="flex flex-col gap-0.5">
                                            {forms
                                                .filter(form => !form.pinned)
                                                .map(form => (
                                                    <SidebarFormItem 
                                                        key={form.id}
                                                        form={form}
                                                        projects={projects}
                                                    />
                                                ))
                                            }
                                        </div>
                                    </CollapsibleContent>
                                </SidebarMenuItem>
                            </Collapsible>
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger 
                                render={
                                    <SidebarMenuButton
                                        size="lg"
                                        className="
                                            data-[state=open]:bg-sidebar-accent
                                            data-[state=open]:text-sidebar-accent-foreground
                                        "
                                    >
                                        <UserInfo user={user!} />
                                    </SidebarMenuButton>
                                }
                            />

                            <DropdownMenuContent
                                className="
                                    w-(--radix-dropdown-menu-trigger-width) 
                                    min-w-56 
                                    rounded-lg
                                "
                                side="top"
                                align="end"
                                sideOffset={4}
                            >
                                <div className="flex flex-row gap-2">
                                    <UserInfo user={user!} />
                                </div>
                                
                                <DropdownMenuSeparator />
                                
                                <DropdownMenuGroup>
                                    <DropdownMenuItem>
                                        <CircleUserIcon />
                                        {i18nSidebar("profile")}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() => router.push(`/settings`)}
                                    >
                                        <SettingsIcon />
                                        {i18nSidebar("settings")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                                
                                <DropdownMenuSeparator />
                                
                                <DropdownMenuGroup>
                                    <DropdownMenuItem 
                                        variant="destructive"
                                        onClick={() => logout()}
                                    >
                                        <LogOutIcon />
                                        {i18nSidebar("logout")}
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
        </Sidebar>
    )
}
