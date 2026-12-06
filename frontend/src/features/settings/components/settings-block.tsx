import { cn } from "@/lib/utils"
import { SettingsBlockProps } from "../types/types"

export function SettingsBlock({
    title,
    description,
    render,
    className,
    titleClassName,
    descriptionClassName,
}: SettingsBlockProps) {
    return (
        <div className={cn("flex flex-col gap-3", className)}>
            <div className="flex flex-col gap-1">
                <span className={cn("text-sm font-medium", titleClassName)}>
                    {title}
                </span>

                {description && (
                    <span className={cn(
                        "text-sm text-muted-foreground",
                        descriptionClassName
                    )}>
                        {description}
                    </span>
                )}
            </div>

            {render()}
        </div>
    )
}