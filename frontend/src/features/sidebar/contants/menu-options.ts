import { 
    ArchiveIcon, 
    FolderClosedIcon, 
    HomeIcon, 
    LibraryBigIcon, 
    SearchIcon, 
    Trash2Icon 
} from "lucide-react"
import { MenuOption } from "../types/menu"

export const MENU_OPTIONS: MenuOption[] = [
    {
        title: "home",
        icon: HomeIcon,
        role: "link",
        href: "/",
    },
    {
        title: "search",
        icon: SearchIcon,
        role: "button",
        actionKey: "search"
    },
    {
        title: "library",
        icon: LibraryBigIcon,
        role: "link",
        href: "/library"
    },
    {
        title: "projects",
        icon: FolderClosedIcon,
        role: "link",
        href: "/projects"
    },
    {
        title: "archived",
        icon: ArchiveIcon,
        role: "link",
        href: "/archived"
    },
    {
        title: "trash",
        icon: Trash2Icon,
        role: "link",
        href: "/trash"
    },
]