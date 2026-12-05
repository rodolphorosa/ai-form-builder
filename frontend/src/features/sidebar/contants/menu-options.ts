import { 
    ArchiveIcon, 
    FolderClosedIcon, 
    HomeIcon, 
    LibraryBigIcon, 
    LucideIcon, 
    SearchIcon, 
    Trash2Icon 
} from "lucide-react"
import { MenuOption } from "../types/menu"

export const MENU_OPTIONS: MenuOption[] = [
    {
        title: "home",
        icon: HomeIcon,
        href: "/"
    },
    {
        title: "search",
        icon: SearchIcon,
        href: "/search"
    },
    {
        title: "library",
        icon: LibraryBigIcon,
        href: "/library"
    },
    {
        title: "projects",
        icon: FolderClosedIcon,
        href: "/projects"
    },
    {
        title: "archived",
        icon: ArchiveIcon,
        href: "/archived"
    },
    {
        title: "trash",
        icon: Trash2Icon,
        href: "/trash"
    },
]