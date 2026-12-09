import { cn } from "@/lib/utils"

interface Props {
    title: string
    description?: string
}

export function PageTitle({ title, description }: Props) {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-xl font-semibold">
                {title}
            </span>
            <span className={cn(
                "font-medium text-muted-foreground",
                !description && "invisible"
            )}>
                {description || "Project description"}
            </span>
        </div>
    )
}
