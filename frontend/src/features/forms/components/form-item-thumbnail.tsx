import { Item } from "@/features/forms/types/form"
import { ChevronDown } from "lucide-react"

interface Props {
    item: Item
}

export default function FormItemThumbnail({ item }: Props) {
    switch (item.type) {
        case "text":
            return <div className="p-1 w-full bg-muted rounded" />

        case "textarea":
            return <div className="p-2 w-full bg-muted rounded" />

        case "checkbox":
            return (
                <div className="flex gap-1">
                    <div className="size-1.5 border rounded-[1px]" />
                    <div className="flex-1 p-1 w-full bg-muted rounded" />
                </div>
            )

        case "radio":
            return (
                <div className="flex gap-1">
                    <div className="size-1.5 rounded-full border" />
                    <div className="flex-1 p-1 w-1/2 bg-muted rounded" />
                </div>
            )

        case "select":
            return (
                <div 
                    className="
                        p-1 
                        w-full 
                        bg-muted 
                        rounded 
                        flex 
                        justify-end 
                        items-center px-1
                    "
                >
                    <ChevronDown className="h-1 w-1 shrink-0" />
                </div>
            )
        default:
            return <div className="p-1 w-full bg-muted rounded" />
    }
}
